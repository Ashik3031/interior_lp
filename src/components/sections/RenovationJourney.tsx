
"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Instrument_Sans } from "next/font/google";
import { JOURNEY_STEPS } from "@/data/services";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const sans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
});

// Enable horizontal journey on desktop, tablet and mobile.
const PIN_QUERY = "(min-width: 320px)";

// Height of the fixed website header.
const HEADER_OFFSET = 64;

// One image per journey step.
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

    const find = (selector: string) =>
      section.querySelector<HTMLElement>(selector);

    mm.add(PIN_QUERY, () => {
      const stage = find("[data-stage]");
      const track = find("[data-track]");
      const bar = find("[data-progress]");

      if (!stage || !track || !bar) return;

      const cards = gsap.utils.toArray<HTMLElement>(
        "[data-card]",
        track
      );

      if (cards.length < 2) return;

      // Activate responsive horizontal styles before measuring.
      section.dataset.pinned = "true";

      // Actual horizontal distance between the first and last cards.
      const getDistance = () => {
        return (
          cards[cards.length - 1].offsetLeft -
          cards[0].offsetLeft
        );
      };

      // Dynamically calculate the required vertical scroll space.
      const updateStageHeight = () => {
        const distance = getDistance();

        const stickyHeight = Math.max(
          320,
          window.innerHeight - HEADER_OFFSET
        );

        stage.style.height = `${stickyHeight + distance}px`;
      };

      // Initial measurement.
      updateStageHeight();

      const timeline = gsap.timeline({
        defaults: {
          ease: "none",
          duration: 1,
        },

        scrollTrigger: {
          trigger: stage,
          start: `top ${HEADER_OFFSET}px`,
          end: "bottom bottom",
          scrub: 0.8,
          invalidateOnRefresh: true,

          // Recalculate dimensions when viewport changes.
          onRefreshInit() {
            updateStageHeight();
          },
        },

        onUpdate() {
          setActiveIndex(
            Math.round(
              this.progress() * (cards.length - 1)
            )
          );
        },
      });

      // Horizontal movement.
      timeline.to(
        track,
        {
          x: () => -getDistance(),
        },
        0
      );

      // Progress indicator.
      timeline.fromTo(
        bar,
        {
          scaleX: 1 / cards.length,
        },
        {
          scaleX: 1,
        },
        0
      );

      // Refresh after initial layout.
      ScrollTrigger.refresh();

      return () => {
        delete section.dataset.pinned;

        stage.style.height = "";

        setActiveIndex(0);
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="our-process"
      aria-labelledby="process-heading"
      className={`${sans.className} group/journey bg-[#FFFFFF] text-[#20201E]`}
    >
      <div
        data-stage
        style={
          {
            "--steps": total,
          } as CSSProperties
        }
        className="relative"
      >
        {/* Sticky viewport */}
        <div
          className="
            flex flex-col
            py-16

            group-data-[pinned=true]/journey:sticky
            group-data-[pinned=true]/journey:top-16
            group-data-[pinned=true]/journey:h-[calc(100svh-4rem)]
            group-data-[pinned=true]/journey:overflow-hidden
            group-data-[pinned=true]/journey:py-6
          "
        >
          {/* Section heading */}
          <header
            className="
              flex flex-col
              gap-6
              px-6
              sm:px-10
              lg:px-[5.27vw]
            "
          >
            <div>
                <p className="mb-4 text-sm font-semibold text-[#B49A70] sm:text-base">
                  Our process
                </p>

                <h2
                  id="process-heading"
                  className="
                  max-w-[18ch]
                  text-[clamp(2.1rem,5.5vw,4.5rem)]
                  font-medium
                  leading-[1.03]
                  tracking-[-0.045em]
                "
                >
                  Your villa transformation,{" "}
                    <span className="text-[#77746D]">
                      step by step.
                    </span>
                </h2>
            </div>
          </header>

          {/* Horizontal journey cards */}
          <div
            className="
              mt-10
              min-h-0

              group-data-[pinned=true]/journey:mt-7
              group-data-[pinned=true]/journey:flex-1
            "
          >
            <ol
              data-track
              role="list"
              className="
                flex
                flex-col
                gap-4
                px-6

                sm:px-10
                lg:px-[5.27vw]

                group-data-[pinned=true]/journey:h-full
                group-data-[pinned=true]/journey:w-max
                group-data-[pinned=true]/journey:flex-row
                group-data-[pinned=true]/journey:gap-4
                group-data-[pinned=true]/journey:px-[9vw]
                group-data-[pinned=true]/journey:will-change-transform

                sm:group-data-[pinned=true]/journey:gap-6
                sm:group-data-[pinned=true]/journey:px-[17.5vw]

                lg:group-data-[pinned=true]/journey:gap-8
                lg:group-data-[pinned=true]/journey:px-[27vw]
              "
            >
              {JOURNEY_STEPS.map((step, index) => {
                const isActive = index === activeIndex;
                const image = STEP_IMAGES[index];

                return (
                  <li
                    key={step.number}
                    data-card
                    aria-current={
                      isActive ? "step" : undefined
                    }
                    className="
                      relative
                      isolate
                      flex
                      flex-col
                      justify-between
                      overflow-hidden
                      bg-[#F7F5F0]
                      p-6
                      text-[#20201E]
                      transition-[background-color,color,scale]
                      duration-500

                      gap-8

                      group-data-[pinned=true]/journey:w-[82vw]
                      group-data-[pinned=true]/journey:h-full
                      group-data-[pinned=true]/journey:shrink-0
                      group-data-[pinned=true]/journey:scale-[0.94]
                      group-data-[pinned=true]/journey:gap-4
                      group-data-[pinned=true]/journey:p-5

                      sm:group-data-[pinned=true]/journey:w-[65vw]
                      sm:group-data-[pinned=true]/journey:p-7

                      lg:group-data-[pinned=true]/journey:w-[46vw]

                      group-data-[pinned=true]/journey:aria-[current=step]:scale-100
                      group-data-[pinned=true]/journey:aria-[current=step]:bg-[#20201E]
                      group-data-[pinned=true]/journey:aria-[current=step]:text-[#F7F5F0]
                    "
                  >
                    {/* Background image */}
                    {image && (
                      <div
                        aria-hidden="true"
                        className={`
                          absolute
                          inset-0
                          -z-10
                          hidden
                          transition-opacity
                          duration-500
                          motion-reduce:transition-none
                          group-data-[pinned=true]/journey:block
                          ${isActive
                            ? "opacity-100"
                            : "opacity-0"
                          }
                        `}
                      >
                        <Image
                          src={image}
                          alt=""
                          fill
                          sizes="
                            (min-width: 1024px) 46vw,
                            (min-width: 640px) 65vw,
                            82vw
                          "
                          loading="eager"
                          className="object-cover"
                        />

                        {/* Readability overlay */}
                        <div
                          className="
                            absolute
                            inset-0
                            bg-gradient-to-t
                            from-black/80
                            via-black/35
                            to-black/10
                          "
                        />
                      </div>
                    )}

                    {/* Step number */}
                    <span
                      aria-hidden="true"
                      className="
                        text-[clamp(4rem,12vw,10.5rem)]
                        font-medium
                        leading-[0.8]
                        tracking-[-0.06em]
                        tabular-nums
                        opacity-20

                        group-data-[pinned=true]/journey:text-[clamp(4rem,10vw,13vh)]
                      "
                    >
                      {step.number}
                    </span>

                    {/* Step content */}
                    <div>
                      <h3
                        className="
                          text-[clamp(1.5rem,3vw,3rem)]
                          font-medium
                          leading-[1.1]
                          tracking-[-0.03em]
                        "
                      >
                        {step.title}
                      </h3>

                      <p
                        className="
                          mt-3
                          max-w-xl
                          text-sm
                          leading-relaxed
                          opacity-70

                          sm:text-base
                          lg:text-lg

                          group-data-[pinned=true]/journey:aria-[current=step]:opacity-90
                        "
                      >
                        {step.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Progress indicator */}
          <div
            aria-hidden="true"
            className="
              mt-5
              hidden
              items-center
              gap-4
              px-6

              sm:px-10
              lg:px-[5.27vw]

              group-data-[pinned=true]/journey:flex
            "
          >
            <span
              className="
                h-px
                flex-1
                bg-[#D9D2C5]
              "
            >
              <span
                data-progress
                className="
                  block
                  h-full
                  origin-left
                  bg-[#B49A70]
                "
              />
            </span>

            <span
              className="
                whitespace-nowrap
                text-sm
                font-medium
                tabular-nums
                sm:text-base
              "
            >
              {JOURNEY_STEPS[activeIndex]?.number}

                <span className="text-[#77746D]">
                  {" "}
                  / {JOURNEY_STEPS[total - 1]?.number}
                </span>
              </span>
          </div>
        </div>
      </div>
    </section>
  );
}
