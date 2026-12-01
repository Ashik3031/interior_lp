import { Fragment } from "react";
import { Instrument_Sans } from "next/font/google";
import { INTRODUCTION_COPY } from "@/data/campaignConfig";
import { BeforeAfterComparison } from "@/components/ui/BeforeAfterComparison";
import { IntroductionMotion } from "@/components/sections/IntroductionMotion";

const sans = Instrument_Sans({ subsets: ["latin"], display: "swap" });

const MUTED = "text-[#77746D]";
const SHELL = "px-6 sm:px-10 lg:px-[5.27vw]";
// Left label column and right content column, matching the reference proportions.
const GRID = "grid gap-y-8 lg:grid-cols-[725fr_976fr]";

/** Wraps each word in a line-mask span for smooth scroll-triggered reveal. */
function RevealWords({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${index}-${word}`}>
          <span className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
            <span
              data-word
              className={`inline-block will-change-transform ${className}`}
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </>
  );
}

/** Charcoal lead and muted grey tail: split after the first sentence, otherwise near the middle. */
function splitTone(text: string): [string, string] {
  const sentence = text.match(/^(.+?[.!?:—])\s+(.+)$/);
  if (sentence) return [sentence[1], sentence[2]];
  const words = text.split(" ");
  const cut = Math.ceil(words.length / 2);
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

export function IntroductionSection() {
  const { heading, paragraphs, painPoints, closing, ctaLabel } =
    INTRODUCTION_COPY;
  const [lead, ...rest] = paragraphs;
  const [closingLead, closingTail] = splitTone(closing);
  const statement = `${heading}${/[.!?]$/.test(heading) ? "" : "."}`;

  return (
    <section
      id="introduction"
      aria-labelledby="intro-heading"
      className={`${sans.className} bg-[#FFFFFF] py-20 text-[#20201E] lg:py-36`}
    >
      <IntroductionMotion>
        <div className={SHELL}>
          {/* Block 1: one confident two-line headline, then statement + story on the shared grid */}
          <h2
            id="intro-heading"
            data-text-reveal
            className="text-[clamp(2.75rem,7.4vw,8.25rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[#20201E]"
          >
            <span className="block">
              <RevealWords text="Luxury villa renovation" />
            </span>
            <span className="block">
              <RevealWords text="in Dubai" className="text-[#B49A70]" />
            </span>
          </h2>

          <div className={`${GRID} mt-12 border-t border-[#20201E]/15 pt-8 lg:mt-20 lg:pt-10`}>
            {/* Left: the brand promise, set as a strong statement */}
            <h3
              data-text-reveal
              data-delay="0.1"
              className="max-w-[16ch] text-[clamp(1.75rem,2.9vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#20201E] lg:pr-12"
            >
              <RevealWords text={statement} />
            </h3>

            {/* Right: the story, in two clear steps of emphasis */}
            <div>
              {lead && (
                <p
                  data-text-reveal
                  data-delay="0.2"
                  className={`max-w-[34ch] text-[clamp(1.3rem,1.9vw,2.25rem)] font-normal leading-[1.28] tracking-[-0.02em] ${MUTED}`}
                >
                  <RevealWords text={lead} />
                </p>
              )}

              {rest.length > 0 && (
                <div
                  data-text-reveal
                  data-delay="0.3"
                  className="mt-8 max-w-[52ch] space-y-4 border-l-2 border-[#B49A70] pl-5 text-base leading-[1.7] text-[#20201E] sm:text-lg lg:mt-12"
                >
                  {rest.map((paragraph) => (
                    <p key={paragraph}>
                      <RevealWords text={paragraph} />
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Block 2: interactive Before & After villa comparison */}
        <div className="mt-20 lg:mt-[140px]">
          <div className={SHELL}>
            <div data-reveal className={GRID}>
              <p className="text-base font-semibold text-[#B49A70] lg:pt-3 lg:text-[clamp(1rem,1.05vw,1.25rem)]">
                Before &amp; After
              </p>

              <h3 className="text-[clamp(2rem,3.4vw,4rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#20201E]">
                Your Existing Villa.
                <span className="block text-[#B49A70]">
                  A Completely New Experience.
                </span>
              </h3>
            </div>
          </div>

          <div
            data-reveal
            className="mt-8 sm:mt-10 sm:px-10 lg:mt-12 lg:px-[5.27vw]"
          >
            <BeforeAfterComparison
              beforeSrc="https://res.cloudinary.com/dugtxybef/image/upload/v1796103288/Underwhelming_Modern_Villa_Living_Room_qconei.png"
              beforeAlt="Existing modern Dubai villa living room before Richman Interiors renovation"
              afterSrc="https://res.cloudinary.com/dugtxybef/image/upload/v1796103288/Warm_Gold-Accented_Luxury_Living_Room_pwoikd.png"
              afterAlt="Transformed warm gold-accented luxury Dubai villa living room after Richman Interiors renovation"
              className="sm:rounded-[6px]"
            />
          </div>
        </div>

        <div className={SHELL}>
          {/* Block 3: heading and button on the left, numbered rows on the right */}
          <div className={`${GRID} mt-20 lg:mt-40`}>
            <div className="self-start lg:sticky lg:top-28 lg:pr-16">
              <p data-reveal className="max-w-[12ch] text-[clamp(2.5rem,3.7vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.035em]">
                {closingLead}{" "}
                <span className={`block ${MUTED}`}>{closingTail}</span>
              </p>

              <a
                href="#services"
                className="group mt-10 inline-flex h-[58px] items-center gap-4 rounded-full bg-[#20201E] px-8 text-[17px] font-semibold text-[#F7F5F0] transition-colors hover:bg-[#B49A70] hover:text-[#20201E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20201E]"
              >
                {ctaLabel}
                <svg aria-hidden="true" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3.5 w-5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
                  <path d="M0 7h18M12 1l6 6-6 6" />
                </svg>
              </a>
            </div>

            <ol role="list" className="border-t border-[#D9D2C5]">
              {painPoints.map((point, i) => {
                const [first, second] = splitTone(point);
                return (
                  <li key={point} data-reveal className="flex border-b border-[#D9D2C5] py-8">
                    <span aria-hidden="true" className="w-12 shrink-0 self-center text-base tabular-nums text-[#B49A70] lg:w-[70px] lg:text-xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[clamp(1.5rem,2.32vw,2.75rem)] font-medium leading-[1.17] tracking-[-0.025em]">
                      {first} <span className={MUTED}>{second}</span>
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </IntroductionMotion>
    </section>
  );
}