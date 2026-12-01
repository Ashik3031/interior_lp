"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Instrument_Sans } from "next/font/google";
import { JOURNEY_STEPS } from "@/data/services";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const sans = Instrument_Sans({ subsets: ["latin"], display: "swap" });

// Pinned horizontal scroll needs a wide and reasonably tall screen.
const PIN_QUERY =
  "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

// One photo per step, in the same order as JOURNEY_STEPS.
// Tip: move these into JOURNEY_STEPS as an `image` field once you are happy with them.
const STEP_IMAGES = [
  "https://res.cloudinary.com/dugtxybef/image/upload/v1796104406/pexels-shvets-production-9049801_ufvgzq.jpg",
  "https://res.cloudinary.com/dugtxybef/image/upload/v1796104404/pexels-mahmoudramadan-36444546_fvdnmi.jpg",
  "https://res.cloudinary.com/dugtxybef/image/upload/v1794830852/Skyline_Villa_Retreat_with_Pool_c8kaby.png",
  "https://res.cloudinary.com/dugtxybef/image/upload/v1796104405/pexels-thoinamcao-15124970_airrp1.jpg",
  "https://res.cloudinary.com/dugtxybef/image/upload/v1794812576/Sunlit_Coastal_Luxury_Living_Room_gfyzqx.png",
];

export function RenovationJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = JOURNEY_STEPS.length;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const find = (selector: string) => section.querySelector<HTMLElement>(selector);

    mm.add(PIN_QUERY, () => {
      const stage = find("[data-stage]");
      const track = find("[data-track]");
      const bar = find("[data-progress]");
      if (!stage || !track || !bar) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", track);
      if (cards.length < 2) return;

      section.dataset.pinned = "true"; // switch the CSS before measuring

      // Distance that brings the last card to where the first one started.
      const distance = () => cards[cards.length - 1].offsetLeft - cards[0].offsetLeft;

      const timeline = gsap.timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: {
          trigger: stage,
          start: "top 64px", // height of the fixed site header
          end: "bottom bottom",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
        // Follows the smoothed movement, so highlight and position stay in step.
        onUpdate() {
          setActiveIndex(Math.round(this.progress() * (cards.length - 1)));
        },
      });
      timeline.to(track, { x: () => -distance() }, 0);
      timeline.fromTo(bar, { scaleX: 1 / cards.length }, { scaleX: 1 }, 0);

      return () => {
        delete section.dataset.pinned;
        setActiveIndex(0);
      };
    });

    return () => mm.revert();
  }, []);

  return (
    // No overflow-hidden on this section or its parents: the stage is sticky.
    <section
      ref={sectionRef}
      id="our-process"
      aria-labelledby="process-heading"
      className={`${sans.className} group/journey bg-white text-black`}
    >
      <div
        data-stage
        style={{ "--steps": total } as CSSProperties}
        className="relative group-data-[pinned=true]/journey:h-[calc(100vh+(var(--steps)-1)*70vh)]"
      >
        <div className="flex flex-col py-20 group-data-[pinned=true]/journey:sticky group-data-[pinned=true]/journey:top-16 group-data-[pinned=true]/journey:h-[calc(100vh-4rem)] group-data-[pinned=true]/journey:overflow-hidden group-data-[pinned=true]/journey:py-8">
          {/* Header stays still while the cards move */}
          <header className="flex flex-col gap-8 px-6 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-[5.27vw]">
            <div>
              <p className="mb-4 text-base font-semibold">Our process</p>
              <h2 id="process-heading" className="max-w-[18ch] text-[clamp(2.25rem,3.7vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.035em]">
                Your villa transformation, <span className="text-[#B3B3B3]">step by step.</span>
              </h2>
            </div>
          </header>

          {/* Cards: a vertical stack by default, a sideways track when pinned */}
          <div className="mt-12 min-h-0 group-data-[pinned=true]/journey:mt-8 group-data-[pinned=true]/journey:flex-1">
            <ol
              data-track
              role="list"
              className="flex flex-col gap-4 px-6 sm:px-10 lg:px-[5.27vw] group-data-[pinned=true]/journey:h-full group-data-[pinned=true]/journey:w-max group-data-[pinned=true]/journey:flex-row group-data-[pinned=true]/journey:gap-8 lg:group-data-[pinned=true]/journey:px-[27vw] group-data-[pinned=true]/journey:will-change-transform"
            >
              {JOURNEY_STEPS.map((step, index) => {
                const isActive = index === activeIndex;
                const image = STEP_IMAGES[index];
                return (
                  <li
                    key={step.number}
                    data-card
                    aria-current={isActive ? "step" : undefined}
                    className="relative isolate flex flex-col justify-between gap-10 overflow-hidden bg-[#F3F3F1] p-8 text-black transition-[background-color,color,scale] duration-500 group-data-[pinned=true]/journey:w-[46vw] group-data-[pinned=true]/journey:shrink-0 group-data-[pinned=true]/journey:scale-[0.94] group-data-[pinned=true]/journey:gap-3 group-data-[pinned=true]/journey:p-7 group-data-[pinned=true]/journey:aria-[current=step]:scale-100 group-data-[pinned=true]/journey:aria-[current=step]:bg-[#171918] group-data-[pinned=true]/journey:aria-[current=step]:text-white"
                  >
                    {/* Photo and readability gradient: only used while pinned, fades in on the active card */}
                    {image && (
                      <div
                        aria-hidden="true"
                        className={`absolute inset-0 -z-10 hidden transition-opacity duration-500 motion-reduce:transition-none group-data-[pinned=true]/journey:block ${isActive ? "opacity-100" : "opacity-0"
                          }`}
                      >
                        <Image
                          src={image}
                          alt=""
                          fill
                          sizes="46vw"
                          loading="eager"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10" />
                      </div>
                    )}

                    <span aria-hidden="true" className="text-[clamp(4rem,9vw,10.5rem)] font-medium leading-[0.8] tracking-[-0.06em] tabular-nums opacity-20 group-data-[pinned=true]/journey:text-[min(9vw,13vh)]">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-[clamp(1.75rem,2.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.03em]">
                        {step.title}
                      </h3>
                      <p className="mt-4 max-w-xl text-base leading-relaxed opacity-70 lg:text-lg group-data-[pinned=true]/journey:aria-[current=step]:opacity-90">
                        {step.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div aria-hidden="true" className="mt-8 hidden items-center gap-6 px-[5.27vw] group-data-[pinned=true]/journey:flex">
            <span className="h-px flex-1 bg-[#E2E2E0]">
              <span data-progress className="block h-full origin-left bg-black" />
            </span>
            <span className="text-base font-medium tabular-nums">
              {JOURNEY_STEPS[activeIndex]?.number}
              <span className="text-[#B3B3B3]"> / {JOURNEY_STEPS[total - 1]?.number}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}