import { Instrument_Sans } from "next/font/google";
import { BUDGET_SECTION_COPY } from "@/data/services";
import { IntroductionMotion } from "./IntroductionMotion";

const sans = Instrument_Sans({ subsets: ["latin"], display: "swap" });

/** First sentence (or first half) in black, the rest in grey. */
function splitTone(text: string): [string, string] {
  const sentence = text.match(/^(.+?[.!?:—])\s+(.+)$/);
  if (sentence) return [sentence[1], sentence[2]];
  const words = text.split(" ");
  const cut = Math.ceil(words.length / 2);
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

export function BudgetSection() {
  const { heading, question, answerIntro, tiers, closing } = BUDGET_SECTION_COPY;
  const [headingLead, headingTail] = splitTone(heading);

  return (
    // No overflow-hidden here or on parents: the left column is sticky.
    <section
      id="investment"
      aria-labelledby="investment-heading"
      className={`${sans.className} bg-[#F7F5F0] py-20 text-[#20201E] lg:py-36`}
    >
      <IntroductionMotion>
        <div className="px-6 sm:px-10 lg:px-[5.27vw]">
          <div className="grid gap-14 lg:grid-cols-[725fr_976fr] lg:gap-0">
            {/* LEFT: heading and the question */}
            <div className="self-start lg:sticky lg:top-28 lg:pr-16">
              <p className="mb-5 text-base font-semibold text-[#B49A70]">Transparent investment</p>
              <h2 id="investment-heading" className="max-w-[15ch] text-[clamp(2.5rem,3.7vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.035em]">
                {headingLead} <span className="text-[#77746D]">{headingTail}</span>
              </h2>
              <p className="mt-10 max-w-lg text-2xl font-medium leading-[1.2] tracking-[-0.02em]">
                {question}
              </p>
              <p className="mt-3 max-w-lg text-lg leading-relaxed text-[#77746D]">
                {answerIntro}
              </p>
            </div>

            {/* RIGHT: tiers as large thin-lined rows */}
            <ol role="list" className="border-t border-[#D9D2C5]">
              {tiers.map((tier, index) => (
                <li key={tier.id} data-reveal className="group flex border-b border-[#D9D2C5] py-9 lg:py-12">
                  <span aria-hidden="true" className="w-12 shrink-0 pt-2 text-base tabular-nums text-[#B49A70] transition-colors group-hover:text-[#20201E] lg:w-[70px] lg:text-xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-5 xl:flex-row xl:items-start xl:justify-between xl:gap-10">
                    <div className="max-w-xl">
                      <h3 className="text-[clamp(1.625rem,2.32vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em]">
                        {tier.title}
                      </h3>
                      <p className="mt-3 text-lg leading-relaxed text-[#77746D]">
                        {tier.scopeSummary}
                      </p>
                    </div>
                    <p className="w-fit shrink-0 rounded-full border border-[#D9D2C5] bg-[#FFFFFF] px-6 py-3 text-lg font-semibold tracking-[-0.015em] tabular-nums transition-colors duration-300 group-hover:border-[#B49A70] group-hover:bg-[#B49A70] group-hover:text-[#20201E] xl:max-w-[45%] xl:shrink xl:text-xl">
                      {tier.priceRange}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Closing banner, aligned with warm sand and rich charcoal CTA */}
          <div data-reveal className="mt-16 flex flex-col gap-8 bg-[#EAE5DC] p-8 text-[#20201E] ring-1 ring-[#D9D2C5] sm:p-12 lg:mt-28 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:p-16">
            <p className="max-w-4xl text-[clamp(1.375rem,2vw,2.25rem)] font-medium leading-[1.2] tracking-[-0.025em]">
              {closing}
            </p>
            <a href="#consultation-form" className="group inline-flex min-h-[58px] w-fit shrink-0 items-center gap-4 rounded-full bg-[#20201E] px-8 py-3 text-[17px] font-medium text-white transition-colors hover:bg-[#B49A70] hover:text-[#20201E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20201E]">
              Request site visit
              <svg aria-hidden="true" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3.5 w-5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
                <path d="M0 7h18M12 1l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </IntroductionMotion>
    </section>
  );
}