import Image from "next/image";
import { Instrument_Sans } from "next/font/google";
import { RENOVATION_SERVICES } from "@/data/services";
import { IntroductionMotion } from "./IntroductionMotion";

const sans = Instrument_Sans({ subsets: ["latin"], display: "swap" });

const MUTED = "text-[#77746D]";

// Desktop collage on a 12-column grid: a tall feature beside two stacked cards,
// then the same arrangement mirrored. Repeats every six services.
const COLLAGE = [
  {
    slot: "md:col-span-2 lg:col-span-7 lg:col-start-1 lg:row-span-2",
    wide: true,
  },
  { slot: "lg:col-span-5 lg:col-start-8", wide: false },
  { slot: "lg:col-span-5 lg:col-start-8", wide: false },
  { slot: "lg:col-span-5 lg:col-start-1", wide: false },
  { slot: "lg:col-span-5 lg:col-start-1", wide: false },
  {
    slot: "md:col-span-2 lg:col-span-7 lg:col-start-6 lg:row-span-2",
    wide: true,
  },
];

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="h-3.5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
    >
      <path d="M0 7h18M12 1l6 6-6 6" />
    </svg>
  );
}

export function RenovationServices() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className={`${sans.className} bg-[#F7F5F0] py-20 text-[#20201E] lg:py-28`}
    >
      {/* Shared scroll-reveal wrapper from the introduction section */}
      <IntroductionMotion>
        <div className="px-6 sm:px-10 lg:px-[5.27vw]">
          <header
            data-reveal
            className="grid gap-10 lg:grid-cols-[725fr_976fr] lg:gap-y-0"
          >
            <div className="lg:pr-12">
              <p className="mb-5 text-base font-semibold text-[#B49A70]">
                What your renovation includes
              </p>
              <h2
                id="services-heading"
                className="max-w-[15ch] text-[clamp(2.5rem,3.7vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.035em]"
              >
                Every space. Every detail.{" "}
                <span className={MUTED}>One complete transformation.</span>
              </h2>
            </div>

            <div className="lg:pt-1">
              <p className="max-w-[900px] text-[clamp(1.375rem,1.7vw,2rem)] font-medium leading-[1.15] tracking-[-0.025em]">
                Six architectural disciplines brought together{" "}
                <span className={MUTED}>
                  to reimagine every room of your villa with cohesive materials
                  and craftsmanship.
                </span>
              </p>
              <a
                href="#consultation-form"
                className="group mt-10 inline-flex min-h-[58px] items-center gap-4 rounded-full bg-[#20201E] px-8 py-3 text-[17px] font-medium text-white transition-colors hover:bg-[#B49A70] hover:text-[#20201E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20201E]"
              >
                Discuss your villa scope
                <Arrow />
              </a>
            </div>
          </header>

          <ul
            role="list"
            className="mt-16 grid gap-6 md:grid-cols-2 lg:mt-28 lg:auto-rows-[minmax(max(420px,21vw),auto)] lg:grid-flow-row-dense lg:grid-cols-12 lg:gap-[30px]"
          >
            {RENOVATION_SERVICES.map((service, index) => {
              const { slot, wide } = COLLAGE[index % COLLAGE.length];
              return (
                <li key={service.number} data-reveal className={`flex ${slot}`}>
                  <article className="group relative isolate flex min-h-[480px] w-full flex-col justify-between gap-16 overflow-hidden p-7 text-white lg:min-h-0 xl:p-[50px]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      loading="lazy"
                      sizes={
                        wide
                          ? "(min-width: 1024px) 53vw, 100vw"
                          : "(min-width: 1024px) 38vw, (min-width: 768px) 45vw, 100vw"
                      }
                      className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                    />
                    {/* Keeps white text readable on bright photos */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 bg-gradient-to-b from-black/65 via-black/20 to-black/80"
                    />

                    <div>
                      <span className="text-sm font-medium tabular-nums text-[#B49A70]">
                        {service.number}
                      </span>
                      <h3
                        className={`mt-3 max-w-[14ch] font-medium leading-[1.12] tracking-[-0.025em] ${wide
                          ? "text-[clamp(2rem,3.4vw,4rem)]"
                          : "text-[clamp(2rem,2.32vw,2.75rem)]"
                          }`}
                      >
                        {service.title}
                      </h3>
                    </div>

                    <div>
                      <p className="max-w-sm text-base leading-relaxed text-white/90">
                        {service.description}
                      </p>
                      {/* after:inset-0 makes the whole card clickable with one real link */}
                      <a
                        href="#consultation-form"
                        className="mt-6 inline-flex h-[58px] items-center gap-4 rounded-full border border-white/45 px-8 text-[17px] font-semibold text-white backdrop-blur-sm transition-colors after:absolute after:inset-0 group-hover:border-white group-hover:bg-white group-hover:text-[#20201E] focus-visible:border-white focus-visible:bg-white focus-visible:text-[#20201E]"
                      >
                        Enquire{" "}
                        <span className="sr-only">about {service.title}</span>
                        <Arrow />
                      </a>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </IntroductionMotion>
    </section>
  );
}