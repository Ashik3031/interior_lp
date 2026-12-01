import { Instrument_Sans } from "next/font/google";
import { FAQS, FAQ_SECTION_COPY } from "@/data/faqs";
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

export function FAQSection() {
  const { eyebrow, heading, description } = FAQ_SECTION_COPY;
  const [headingLead, headingTail] = splitTone(heading);

  return (
    // No overflow-hidden here or on parents: the left column is sticky.
    <section
      id="faqs"
      aria-labelledby="faq-heading"
      className={`${sans.className} bg-[#F7F5F0] py-20 text-[#20201E] lg:py-36`}
    >
      <IntroductionMotion>
        <div className="grid gap-14 px-6 sm:px-10 lg:grid-cols-[725fr_976fr] lg:gap-0 lg:px-[5.27vw]">
          {/* LEFT: heading and contact prompt */}
          <div className="self-start lg:sticky lg:top-28 lg:pr-16">
            <p className="mb-5 text-base font-semibold text-[#B49A70]">{eyebrow}</p>
            <h2 id="faq-heading" className="max-w-[15ch] text-[clamp(2.5rem,3.7vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.035em]">
              {headingLead} <span className="text-[#77746D]">{headingTail}</span>
            </h2>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-[#77746D]">
              {description}
            </p>

            <p className="mt-10 max-w-md text-xl font-medium leading-snug tracking-[-0.015em]">
              Have a specific question about your villa layout or developer
              community?
            </p>
            <a href="#consultation-form" className="group mt-6 inline-flex min-h-[58px] items-center gap-4 rounded-full bg-[#20201E] px-8 py-3 text-[17px] font-semibold text-[#F7F5F0] transition-colors hover:bg-[#B49A70] hover:text-[#20201E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20201E]">
              Speak with our renovation team
              <svg aria-hidden="true" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3.5 w-5 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
                <path d="M0 7h18M12 1l6 6-6 6" />
              </svg>
            </a>
          </div>

          {/* RIGHT: native accordion. Answers stay in the HTML and work without JavaScript.
              The shared "name" keeps one item open at a time in current browsers. */}
          <div className="self-start border-t border-[#D9D2C5]">
            {FAQS.map((faq, index) => (
              <details
                key={faq.id}
                name="richman-faq"
                open={index === 0}
                className="group border-b border-[#D9D2C5]"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 py-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B49A70] lg:gap-0 lg:py-9 [&::-webkit-details-marker]:hidden">
                  <span aria-hidden="true" className="w-8 shrink-0 text-base tabular-nums text-[#77746D] group-open:text-[#B49A70] lg:w-[70px] lg:text-xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="flex-1 text-[clamp(1.25rem,1.8vw,2.125rem)] font-medium leading-[1.2] tracking-[-0.025em]">
                    {faq.question}
                  </h3>
                  {/* Plus that turns into a cross when open */}
                  <span aria-hidden="true" className="ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D9D2C5] transition-[background-color,color,rotate] duration-300 group-open:rotate-45 group-open:border-[#B49A70] group-open:bg-[#B49A70] group-open:text-[#20201E] motion-reduce:transition-none lg:ml-8 lg:h-14 lg:w-14">
                    <svg viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
                      <path d="M8 1v14M1 8h14" />
                    </svg>
                  </span>
                </summary>
                <div className="space-y-4 pb-8 pl-12 pr-4 text-lg leading-relaxed text-[#77746D] lg:pb-10 lg:pl-[70px] lg:pr-24">
                  {faq.paragraphs.map((paragraph, pIndex) => (
                    <p key={pIndex}>{paragraph}</p>
                  ))}
                  {faq.bullets && faq.bullets.length > 0 ? (
                    <ul className="list-disc space-y-2 pl-5 text-base text-[#77746D]">
                      {faq.bullets.map((bullet, bIndex) => (
                        <li key={bIndex}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                  {faq.closing ? <p>{faq.closing}</p> : null}
                  {faq.note ? (
                    <p className="border-l-2 border-[#B49A70] pl-4 text-base text-[#20201E]">
                      {faq.note}
                    </p>
                  ) : null}
                </div>
              </details>
            ))}
          </div>
        </div>
      </IntroductionMotion>
    </section>
  );
}