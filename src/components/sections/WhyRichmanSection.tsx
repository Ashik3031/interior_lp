"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { Instrument_Sans } from "next/font/google";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WHY_RICHMAN_COPY } from "@/data/campaignConfig";

const sans = Instrument_Sans({ subsets: ["latin"], display: "swap" });

const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";
// Stacking needs a wide screen with enough height to show a whole card.
const STACK_QUERY = `(min-width: 1024px) and (min-height: 650px) and ${MOTION_QUERY}`;
const STACK_TOP = 104; // px from the top where the first card sticks
const PEEK = 16; // px of each earlier card that stays visible

const THEMES = [
  { card: "bg-[#171918] text-white", muted: "text-white/70", line: "border-white/25", glow: "rgba(255,255,255,0.14)" },
  { card: "bg-white text-black", muted: "text-[#5F5F5C]", line: "border-black/15", glow: "rgba(23,25,24,0.08)" },
  { card: "bg-[#E2E1DC] text-black", muted: "text-[#4D4D4A]", line: "border-black/20", glow: "rgba(255,255,255,0.75)" },
];

/** First sentence (or first half) in black, the rest in grey. */
function splitTone(text: string): [string, string] {
  const sentence = text.match(/^(.+?[.!?:—])\s+(.+)$/);
  if (sentence) return [sentence[1], sentence[2]];
  const words = text.split(" ");
  const cut = Math.ceil(words.length / 2);
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Moves a soft light to wherever the mouse is on a card. */
function followPointer(event: PointerEvent<HTMLElement>) {
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  // Scale correction keeps the light under the cursor on shrunken cards.
  const scale = box.width / card.offsetWidth || 1;
  card.style.setProperty("--x", `${(event.clientX - box.left) / scale}px`);
  card.style.setProperty("--y", `${(event.clientY - box.top) / scale}px`);
}

export function WhyRichmanSection() {
  const { eyebrow, heading, description, pillars } = WHY_RICHMAN_COPY;
  const [headingLead, headingTail] = splitTone(heading);
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [stacking, setStacking] = useState(false);

  // Header: images open like shutters, then drift at different speeds.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(MOTION_QUERY, () => {
      const q = gsap.utils.selector(section);
      q("[data-shutter]").forEach((el, i) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            delay: i * 0.18,
            ease: "power4.inOut",
            scrollTrigger: { trigger: el.parentElement, start: "top 85%", once: true },
          },
        );
      });
      q("[data-drift]").forEach((el) => {
        const distance = Number((el as HTMLElement).dataset.drift);
        gsap.fromTo(
          el,
          { y: distance },
          {
            y: -distance,
            ease: "none",
            scrollTrigger: { trigger: q("[data-gallery]")[0], start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    });

    return () => mm.revert();
  }, []);

  // Card stack: covered cards shrink and dim, and the side list follows along.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const query = window.matchMedia(STACK_QUERY);
    const items = Array.from(section.querySelectorAll<HTMLElement>("[data-item]"));
    let frame = 0;

    const reset = () =>
      items.forEach((item) => {
        const card = item.querySelector<HTMLElement>("[data-card]");
        const shade = item.querySelector<HTMLElement>("[data-shade]");
        if (card) card.style.transform = "";
        if (shade) shade.style.opacity = "0";
      });

    const update = () => {
      frame = 0;
      const boxes = items.map((item) => item.getBoundingClientRect());

      if (!query.matches) {
        // Normal list: the active item is the last one above the middle of the screen.
        const passed = boxes.filter((box) => box.top < window.innerHeight * 0.55).length;
        setActiveIndex(Math.max(0, passed - 1));
        return;
      }

      // cover[i]: how far card i has slid over the card before it, from 0 to 1.
      const cover = boxes.map((box, i) => {
        if (i === 0) return 1;
        const previous = boxes[i - 1];
        const gap = parseFloat(getComputedStyle(items[i - 1]).marginBottom) || 0;
        const travel = items[i - 1].offsetHeight + gap - PEEK;
        return gsap.utils.clamp(0, 1, 1 - (box.top - previous.top - PEEK) / travel);
      });

      let depth = 0;
      for (let i = items.length - 1; i >= 0; i--) {
        const card = items[i].querySelector<HTMLElement>("[data-card]");
        const shade = items[i].querySelector<HTMLElement>("[data-shade]");
        if (card) card.style.transform = `scale(${1 - Math.min(depth, 5) * 0.03})`;
        if (shade) shade.style.opacity = String(Math.min(depth, 1) * 0.25);
        depth += i === 0 ? 0 : cover[i];
      }

      let current = 0;
      cover.forEach((value, i) => { if (value > 0.5) current = i; });
      setActiveIndex(current);
    };

    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onModeChange = () => {
      setStacking(query.matches);
      if (!query.matches) reset();
      schedule();
    };

    onModeChange();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    query.addEventListener("change", onModeChange);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      query.removeEventListener("change", onModeChange);
      reset();
    };
  }, []);

  const jumpTo = (index: number) => {
    const list = sectionRef.current?.querySelector<HTMLElement>("[data-list]");
    if (!list) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>("[data-item]"));
    // A stuck card reports its stuck position, so add up the heights before it instead.
    const offset = items.slice(0, index).reduce(
      (sum, item) => sum + item.offsetHeight + (parseFloat(getComputedStyle(item).marginBottom) || 0),
      0,
    );
    const stickAt = STACK_TOP + (stacking ? index * PEEK : 0);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: window.scrollY + list.getBoundingClientRect().top + offset - stickAt + 1,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    // No overflow-hidden here or on parents: the cards and side list are sticky.
    <section
      ref={sectionRef}
      id="why-richman"
      aria-labelledby="why-richman-heading"
      className={`${sans.className} bg-[#F3F3F1] py-20 text-black lg:py-36`}
    >
      <div className="px-6 sm:px-10 lg:px-[5.27vw]">
        {/* PART 1: heading beside layered, moving photos */}
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <header>
            <p className="mb-5 text-base font-semibold">{eyebrow}</p>
            <h2 id="why-richman-heading" className="max-w-[14ch] text-[clamp(2.5rem,5vw,6rem)] font-medium leading-[1] tracking-[-0.045em]">
              {headingLead} <span className="text-[#A3A3A0]">{headingTail}</span>
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#5F5F5C] lg:text-xl">
              {description}
            </p>
          </header>

          <div data-gallery className="relative w-full pb-16 sm:pb-24 lg:ml-auto lg:max-w-[min(100%,72vh)]">
            <div data-drift="24" className="w-[78%]">
              <div data-shutter className="relative aspect-[4/5] overflow-hidden">
                <Image src="/images/why-consultation.jpg" alt="Richman Interiors designer reviewing villa material selections and renovation plans" fill loading="lazy" sizes="(min-width: 1024px) 35vw, 78vw" className="object-cover" />
              </div>
            </div>
            <div data-drift="70" className="absolute bottom-0 right-0 w-[46%]">
              <div data-shutter className="relative aspect-[3/4] overflow-hidden border-[8px] border-[#F3F3F1]">
                <Image src="/images/why-materials.jpg" alt="Curated villa material palette and 3D interior design presentation" fill loading="lazy" sizes="(min-width: 1024px) 21vw, 46vw" className="object-cover" />
              </div>
            </div>
          </div>
        </div>

        {/* PART 2: clickable side list and stacking cards */}
        <div className="mt-20 grid lg:mt-32 lg:grid-cols-[725fr_976fr]">
          <nav aria-label="Jump to a commitment" className="hidden self-start pr-16 lg:sticky lg:block" style={{ top: STACK_TOP }}>
            <ol>
              {pillars.map((pillar, index) => {
                const isActive = index === activeIndex;
                return (
                  <li key={pillar.title}>
                    <button
                      type="button"
                      onClick={() => jumpTo(index)}
                      aria-current={isActive ? "step" : undefined}
                      className={`group flex w-full cursor-pointer items-center gap-4 py-2.5 text-left text-[clamp(1.125rem,1.5vw,1.75rem)] font-medium tracking-[-0.02em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${isActive ? "text-black" : "text-[#8F8F8C] hover:text-black"}`}
                    >
                      <span aria-hidden="true" className={`h-px shrink-0 bg-current transition-all duration-500 motion-reduce:transition-none ${isActive ? "w-14" : "w-5 group-hover:w-9"}`} />
                      {pillar.title}
                    </button>
                  </li>
                );
              })}
            </ol>
            <p aria-hidden="true" className="mt-8 text-6xl font-medium tracking-[-0.05em] tabular-nums">
              {pad(activeIndex + 1)}
              <span className="text-2xl text-[#A3A3A0]"> / {pad(pillars.length)}</span>
            </p>
          </nav>

          <ol data-list role="list">
            {pillars.map((pillar, index) => {
              const theme = THEMES[index % THEMES.length];
              return (
                <li
                  key={pillar.title}
                  data-item
                  className={`mb-5 last:mb-0 ${stacking ? "sticky mb-[18vh]" : ""}`}
                  style={stacking ? { top: STACK_TOP + index * PEEK } : undefined}
                >
                  <article
                    data-card
                    onPointerMove={followPointer}
                    className={`group relative isolate flex origin-top flex-col justify-between gap-12 overflow-hidden rounded-[28px] p-7 shadow-[0_-12px_40px_-24px_rgba(0,0,0,0.35)] will-change-transform sm:p-10 lg:p-14 ${stacking ? "min-h-[min(480px,calc(100svh-220px))]" : "min-h-[280px]"} ${theme.card}`}
                  >
                    {/* Light that follows the mouse */}
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: `radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), ${theme.glow}, transparent 70%)` }} />

                    <div className={`flex items-start justify-between border-b pb-8 ${theme.line}`}>
                      <span aria-hidden="true" className="text-[clamp(4rem,8vw,9rem)] font-medium leading-[0.8] tracking-[-0.06em] tabular-nums">
                        {pad(index + 1)}
                      </span>
                      <span aria-hidden="true" className={`rounded-full border px-4 py-2 text-sm font-semibold tabular-nums ${theme.line}`}>
                        {pad(index + 1)} / {pad(pillars.length)}
                      </span>
                    </div>

                    <div>
                      <h3 className="max-w-[18ch] text-[clamp(1.875rem,3vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.035em]">
                        {pillar.title}
                      </h3>
                      <p className={`mt-5 max-w-xl text-lg leading-relaxed ${theme.muted}`}>
                        {pillar.description}
                      </p>
                    </div>

                    {/* Dims the card as others stack on top of it */}
                    <div data-shade aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black opacity-0" />
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}