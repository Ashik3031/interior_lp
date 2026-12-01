"use client";

import { useEffect, useRef, useState } from "react";
import { Instrument_Sans } from "next/font/google";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  COMMUNITIES_SECTION_COPY,
  FEATURED_COMMUNITIES,
} from "@/data/communities";
import { trackCTAClick } from "@/lib/analytics";

const sans = Instrument_Sans({ subsets: ["latin"], display: "swap" });

const SPEED = 45; // pixels per second

/** First sentence (or first half) in white, the rest in grey. */
function splitTone(text: string): [string, string] {
  const sentence = text.match(/^(.+?[.!?:—])\s+(.+)$/);
  if (sentence) return [sentence[1], sentence[2]];
  const words = text.split(" ");
  const cut = Math.ceil(words.length / 2);
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3.5 w-5 shrink-0">
      <path d="M0 7h18M12 1l6 6-6 6" />
    </svg>
  );
}

export function CommunitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  // [] means static wrapped pills. Otherwise: how often each row repeats per loop half.
  const [repeats, setRepeats] = useState<number[]>([]);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const tweensRef = useRef<gsap.core.Tween[]>([]);
  const looping = repeats.length > 0;

  const names: string[] = [...FEATURED_COMMUNITIES];
  const rowCount = names.length > 8 ? 3 : names.length > 3 ? 2 : 1;
  const perRow = Math.max(1, Math.ceil(names.length / rowCount));
  const rows = Array.from({ length: rowCount }, (_, r) =>
    names.slice(r * perRow, (r + 1) * perRow),
  ).filter((row) => row.length > 0);

  const [headingLead, headingTail] = splitTone(COMMUNITIES_SECTION_COPY.heading);

  // 1. Measure each row, so that one loop half is always wider than the screen.
  useEffect(() => {
    const area = sectionRef.current?.querySelector<HTMLElement>("[data-rows]");
    if (!area) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;

    const measure = () => {
      if (cancelled) return;
      if (reduced.matches) return setRepeats([]);
      const next = Array.from(area.querySelectorAll("[data-track]"), (track) => {
        const originals = track.querySelectorAll<HTMLElement>("[data-original]");
        const width = Array.from(originals).reduce((sum, el) => sum + el.offsetWidth, 0);
        return width > 0 ? Math.ceil(area.clientWidth / width) : 1;
      });
      setRepeats((prev) => (prev.join() === next.join() ? prev : next));
    };

    // The pills are the same size in both layouts, so they can be measured in either.
    const observer = new ResizeObserver(measure);
    observer.observe(area);
    reduced.addEventListener("change", measure);
    document.fonts.ready.then(measure);

    return () => {
      cancelled = true;
      observer.disconnect();
      reduced.removeEventListener("change", measure);
    };
  }, []);

  // 2. Run the endless loop. Scrolling speeds it up and sets its direction.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || repeats.length === 0) return;
    gsap.registerPlugin(ScrollTrigger);

    const cleanups: (() => void)[] = [];
    const tracks = gsap.utils.toArray<HTMLElement>("[data-track]", section);

    const tweens = tracks.map((track, i) => {
      const reverse = i % 2 === 1;
      const half = track.scrollWidth / 2;
      const tween = gsap.fromTo(
        track,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration: half / SPEED, ease: "none", repeat: -1 },
      );
      // Start deep into the loop so it can also run backwards.
      tween.totalTime(tween.duration() * 1000);

      const row = track.parentElement as HTMLElement;
      let hovered = false;
      let focused = false;
      const sync = () => tween.paused(hovered || focused || pausedRef.current);

      const onEnter = (e: PointerEvent) => {
        if (e.pointerType === "mouse") { hovered = true; sync(); }
      };
      const onLeave = () => { hovered = false; sync(); };
      const onFocusIn = (e: FocusEvent) => {
        const button = e.target as HTMLElement;
        if (!button.matches(":focus-visible")) return;
        focused = true;
        sync();
        // Move the row so that the focused name is on screen.
        const item = button.parentElement as HTMLElement;
        const p = (Math.max(0, item.offsetLeft - 24) / half) % 1;
        // Stay just inside the loop: at the exact edge the clone would be shown instead.
        const q = gsap.utils.clamp(0.00001, 0.99999, reverse ? 1 - p : p);
        tween.totalTime(tween.duration() * (1000 + q));
      };
      const onFocusOut = (e: FocusEvent) => {
        if (row.contains(e.relatedTarget as Node | null)) return;
        focused = false;
        sync();
      };

      row.addEventListener("pointerenter", onEnter);
      row.addEventListener("pointerleave", onLeave);
      row.addEventListener("focusin", onFocusIn);
      row.addEventListener("focusout", onFocusOut);
      cleanups.push(() => {
        row.removeEventListener("pointerenter", onEnter);
        row.removeEventListener("pointerleave", onLeave);
        row.removeEventListener("focusin", onFocusIn);
        row.removeEventListener("focusout", onFocusOut);
      });

      sync();
      return tween;
    });
    tweensRef.current = tweens;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      onUpdate(self) {
        const boost = Math.min(4, Math.abs(self.getVelocity()) / 400);
        tweens.forEach((tween) => {
          gsap.killTweensOf(tween);
          tween.timeScale(self.direction * (1 + boost));
          gsap.to(tween, { timeScale: self.direction, duration: 0.9 });
        });
      },
    });

    return () => {
      cleanups.forEach((fn) => fn());
      trigger.kill();
      tweens.forEach((tween) => {
        gsap.killTweensOf(tween);
        tween.revert();
      });
      tweensRef.current = [];
    };
  }, [repeats]);

  const togglePause = () => {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    tweensRef.current.forEach((tween) => tween.paused(pausedRef.current));
  };

  const handleSelectCommunity = (community: string) => {
    window.dispatchEvent(
      new CustomEvent("richman:select-community", {
        detail: { community },
      }),
    );
    trackCTAClick(`community_${community}`, "communities_section");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById("consultation-form")
      ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="communities"
      aria-labelledby="communities-heading"
      className={`${sans.className} overflow-clip bg-[#EAE5DC] py-20 text-[#20201E] lg:py-36`}
    >
      <header className="grid gap-10 px-6 sm:px-10 lg:grid-cols-[725fr_976fr] lg:gap-0 lg:px-[5.27vw]">
        <div className="lg:pr-12">
          <p className="mb-5 text-base font-semibold text-[#B49A70]">Dubai villa communities</p>
          <h2 id="communities-heading" className="max-w-[15ch] text-[clamp(2.5rem,3.7vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.035em]">
            {headingLead} <span className="text-[#77746D]">{headingTail}</span>
          </h2>
        </div>

        <div className="lg:pt-1">
          <p className="max-w-[900px] text-[clamp(1.375rem,1.7vw,2rem)] font-medium leading-[1.2] tracking-[-0.025em]">
            {COMMUNITIES_SECTION_COPY.description}
          </p>
          <a href="#faqs" className="group mt-10 inline-flex min-h-[58px] items-center gap-4 rounded-full bg-[#20201E] px-8 py-3 text-[17px] font-medium text-white transition-colors hover:bg-[#B49A70] hover:text-[#20201E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20201E]">
            View all Dubai areas covered in FAQs
            <Arrow />
          </a>
        </div>
      </header>

      <div className="mt-16 flex items-center justify-between gap-4 px-6 sm:px-10 lg:mt-24 lg:px-[5.27vw]">
        <p className="text-base text-[#77746D]">Select your community to start an enquiry</p>
        {looping && (
          <button type="button" onClick={togglePause} aria-pressed={paused} className="min-h-[44px] shrink-0 cursor-pointer text-sm text-[#77746D] underline underline-offset-4 hover:text-[#20201E]">
            {paused ? "Play" : "Pause"}
            <span className="sr-only"> moving community list</span>
          </button>
        )}
      </div>

      {/* Static wrapped pills until measured, and for reduced motion. Otherwise a loop. */}
      <div data-rows className={looping ? "mt-6 overflow-clip" : "mt-6 flex flex-wrap px-6 sm:px-10 lg:px-[5.27vw]"}>
        {rows.map((row, rowIndex) => {
          const copies = looping ? (repeats[rowIndex] ?? 1) * 2 : 1;
          return (
            <div key={rowIndex} className={looping ? "py-1.5 lg:py-2" : "contents"}>
              <ul data-track role="list" className={looping ? "flex w-max will-change-transform" : "contents"}>
                {Array.from({ length: copies }, (_, copy) =>
                  row.map((community) => {
                    const isClone = copy > 0;
                    return (
                      <li
                        key={`${community}-${copy}`}
                        data-original={isClone ? undefined : ""}
                        // Spacing lives on the item so both loop halves are exactly equal.
                        className={looping ? "pr-3 lg:pr-4" : "py-1.5 pr-3 lg:pr-4"}
                        aria-hidden={isClone || undefined}
                      >
                        <button
                          type="button"
                          tabIndex={isClone ? -1 : undefined}
                          onClick={() => handleSelectCommunity(community)}
                          className="group flex min-h-[52px] cursor-pointer items-center gap-4 whitespace-nowrap rounded-full border border-[#D9D2C5] bg-[#FFFFFF]/70 px-6 text-left text-lg font-medium tracking-[-0.015em] text-[#20201E] transition-colors duration-300 hover:border-[#20201E] hover:bg-[#20201E] hover:text-white focus-visible:border-[#20201E] focus-visible:bg-[#20201E] focus-visible:text-white lg:min-h-[72px] lg:gap-5 lg:px-9 lg:text-[clamp(1.25rem,1.65vw,2rem)]"
                        >
                          {community}
                          <span className="transition-transform duration-300 group-hover:-rotate-45 motion-reduce:transition-none">
                            <Arrow />
                          </span>
                        </button>
                      </li>
                    );
                  }),
                )}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}