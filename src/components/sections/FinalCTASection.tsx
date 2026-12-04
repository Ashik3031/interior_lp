"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Instrument_Sans } from "next/font/google";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FINAL_CTA_COPY } from "@/data/campaignConfig";
import { trackCTAClick } from "@/lib/analytics";
import { IntroductionMotion } from "./IntroductionMotion";

const sans = Instrument_Sans({ subsets: ["latin"], display: "swap" });

/** First sentence (or first half) in solid white, the rest softer. */
function splitTone(text: string): [string, string] {
  const sentence = text.match(/^(.+?[.!?:—])\s+(.+)$/);
  if (sentence) return [sentence[1], sentence[2]];
  const words = text.split(" ");
  const cut = Math.ceil(words.length / 2);
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

export function FinalCTASection() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [headingLead, headingTail] = splitTone(FINAL_CTA_COPY.heading);

  // The framed card opens to full width as it scrolls into view.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        frame,
        { clipPath: "inset(6% 5.27% 0% 5.27% round 32px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top 85%",
            end: "top 15%",
            scrub: 0.5,
          },
        },
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className={`${sans.className} bg-[#F7F5F0] text-[#F7F5F0]`}
    >
      <IntroductionMotion>
        <div ref={frameRef} className="relative isolate flex min-h-[max(640px,100svh)] flex-col overflow-hidden bg-[#20201E]">
          <div className="absolute inset-0 -z-20 overflow-hidden">
            <div data-image className="absolute inset-0">
              <Image
                src="https://res.cloudinary.com/dugtxybef/image/upload/v1795178756/Warm_Modern_Living_Room_Vignette_uegjn4.png"
                alt="Sunlit luxury Dubai villa interior with warm ivory and travertine finishes by Richman Interiors"
                fill
                loading="lazy"
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
          {/* Darker at the bottom, where the text sits */}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/50 to-black/25" />

          <div className="flex flex-1 flex-col justify-between gap-20 px-6 py-14 sm:px-10 lg:px-[5.27vw] lg:py-20">
            <p className="w-fit rounded-full border border-[#B49A70]/60 bg-[#20201E]/35 px-5 py-2.5 text-sm font-semibold text-[#F7F5F0] backdrop-blur-md">
              Private consultation
            </p>

            <div>
              <h2 id="final-cta-heading" data-reveal className="max-w-[16ch] text-balance text-[clamp(2.75rem,6.6vw,8rem)] font-medium leading-[0.98] tracking-[-0.045em]">
                {headingLead} <span className="text-[#B49A70]">{headingTail}</span>
              </h2>

              <div data-reveal className="mt-10 flex flex-col gap-10 border-t border-[#D9D2C5]/25 pt-8 lg:mt-14 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:pt-10">
                <div className="max-w-2xl space-y-3 text-lg leading-relaxed text-[#F7F5F0]/85 lg:text-xl">
                  {FINAL_CTA_COPY.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <a
                  href="#consultation-form"
                  onClick={() => trackCTAClick(FINAL_CTA_COPY.ctaLabel, "final_cta_section")}
                  className="group inline-flex min-h-[72px] w-full shrink-0 items-center justify-between gap-8 rounded-full bg-[#B49A70] py-2 pl-8 pr-2 text-lg font-semibold text-[#20201E] transition-colors hover:bg-[#F7F5F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B49A70] sm:w-auto"
                >
                  {FINAL_CTA_COPY.ctaLabel}
                  {/* Arrow in a dark circle that tilts on hover */}
                  <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#20201E] text-[#F7F5F0] transition-[rotate] duration-300 group-hover:-rotate-45 motion-reduce:transition-none">
                    <svg viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3.5 w-5">
                      <path d="M0 7h18M12 1l6 6-6 6" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </IntroductionMotion>
    </section>
  );
}