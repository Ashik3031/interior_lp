"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Instrument_Sans } from "next/font/google";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WHY_RICHMAN_COPY } from "@/data/campaignConfig";

const sans = Instrument_Sans({ subsets: ["latin"], display: "swap" });

const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";
const POINTS_COUNT = 3; // how many points to show below the paragraph

/** First sentence (or first half) in black, the rest in grey. */
function splitTone(text: string): [string, string] {
  const sentence = text.match(/^(.+?[.!?:—])\s+(.+)$/);
  if (sentence) return [sentence[1], sentence[2]];
  const words = text.split(" ");
  const cut = Math.ceil(words.length / 2);
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

export function WhyRichmanSection() {
  const { eyebrow, heading, description, pillars } = WHY_RICHMAN_COPY;
  const [headingLead, headingTail] = splitTone(heading);
  const sectionRef = useRef<HTMLElement>(null);
  const points = pillars.slice(0, POINTS_COUNT);

  // Images open like shutters, then drift at different speeds.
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

  return (
    <section
      ref={sectionRef}
      id="why-richman"
      aria-labelledby="why-richman-heading"
      className={`${sans.className} bg-[#FFFFFF] py-20 text-[#20201E] lg:py-36`}
    >
      <div className="px-6 sm:px-10 lg:px-[5.27vw]">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <header>
            <p className="mb-5 text-base font-semibold text-[#B49A70]">{eyebrow}</p>
            <h2 id="why-richman-heading" className="max-w-[14ch] text-[clamp(2.5rem,5vw,6rem)] font-medium leading-[1] tracking-[-0.045em]">
              {headingLead} <span className="text-[#77746D]">{headingTail}</span>
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#77746D] lg:text-xl">
              {description}
            </p>

            {/* A few key points below the paragraph */}
            <ul className="mt-10 max-w-xl border-t border-[#D9D2C5]">
              {points.map((point) => (
                <li
                  key={point.title}
                  className="flex items-center gap-4 border-b border-[#D9D2C5] py-4 text-[clamp(1.125rem,1.5vw,1.5rem)] font-medium tracking-[-0.02em]"
                >
                  <span aria-hidden="true" className="h-px w-8 shrink-0 bg-[#B49A70]" />
                  {point.title}
                </li>
              ))}
            </ul>
          </header>

          <div data-gallery className="relative w-full pb-16 sm:pb-24 lg:ml-auto lg:max-w-[min(100%,72vh)]">
            <div data-drift="24" className="w-[78%]">
              <div data-shutter className="relative aspect-[4/5] overflow-hidden">
                <Image src="https://res.cloudinary.com/dugtxybef/image/upload/v1796383534/pexels-perqued-13722878_r9xkuu.jpg" alt="Richman Interiors designer reviewing villa material selections and renovation plans" fill loading="lazy" sizes="(min-width: 1024px) 35vw, 78vw" className="object-cover" />
              </div>
            </div>
            <div data-drift="70" className="absolute bottom-0 right-0 w-[46%]">
              <div data-shutter className="relative aspect-[3/4] overflow-hidden border-[8px] border-[#FFFFFF]">
                <Image src="https://res.cloudinary.com/dugtxybef/image/upload/v1796383534/pexels-the-ghazi-2152398165-36353381_vlzxvc.jpg" alt="Curated villa material palette and 3D interior design presentation" fill loading="lazy" sizes="(min-width: 1024px) 21vw, 46vw" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}