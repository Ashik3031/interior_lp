import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Instrument_Sans } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { ThankYouActions } from "@/components/sections/ThankYouSummary";
import { Container } from "@/components/ui/Container";

const sans = Instrument_Sans({ subsets: ["latin"], display: "swap" });

const LOGO_SRC =
  "https://res.cloudinary.com/dugtxybef/image/upload/v1796103752/Crisp_White_RTM_Crown_Monogram_qmvcig.png";
const LOGO_FILTER_ID = "rtm-logo-key-thankyou";
const LOGO_STYLE = { filter: `url(#${LOGO_FILTER_ID})` };

const NEXT_STEPS = [
  {
    number: "01",
    title: "Specialist discovery call",
    description:
      "A dedicated Richman Interiors renovation advisor will reach out within 24 hours to discuss your vision and priorities.",
  },
  {
    number: "02",
    title: "Complimentary villa site visit",
    description:
      "We inspect your villa layout, structural conditions, and MEP systems on site to establish an accurate renovation scope.",
  },
  {
    number: "03",
    title: "Itemised proposal & 3D direction",
    description:
      "Receive a transparent, fixed milestone proposal alongside material recommendations and 3D concept visualisations.",
  },
] as const;

export const metadata: Metadata = {
  title: "Thank You | Richman Interiors",
  description:
    "Your private villa renovation consultation request has been received by Richman Interiors Dubai.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <div className={`${sans.className} flex min-h-screen flex-col bg-[#F7F5F0] text-[#20201E]`}>
      <header className="border-b border-[#D9D2C5]/20 bg-[#20201E] text-[#F7F5F0]">
        <svg aria-hidden="true" focusable="false" width="0" height="0" className="absolute">
          <filter id={LOGO_FILTER_ID} colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.329 4.47 0.451 0 -4.375"
              result="key"
            />
            <feComposite in="key" in2="SourceAlpha" operator="in" />
          </filter>
        </svg>

        <div className="flex h-20 items-center justify-between gap-4 px-4 sm:px-10 lg:px-8 xl:px-[5.27vw]">
          <Link
            href="/"
            aria-label="Richman Interiors — Return home"
            className="flex min-w-0 items-center gap-2.5 sm:gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span className="relative block h-10 w-10 shrink-0 lg:h-12 lg:w-12">
              <Image src={LOGO_SRC} alt="" fill priority sizes="48px" className="object-contain" style={LOGO_STYLE} />
            </span>
            <span className="flex flex-col items-start leading-none">
              <span className="font-serif text-base font-normal leading-none uppercase tracking-[0.2em] text-white min-[390px]:text-lg sm:text-[1.35rem] xl:text-[1.75rem]">
                Richman
              </span>
              <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.3em] text-white/75 sm:text-[10px] xl:text-[12.5px]">
                Interiors
              </span>
            </span>
          </Link>

          <Link
            href="/"
            className="group inline-flex min-h-[42px] shrink-0 items-center gap-2.5 rounded-full bg-[#B49A70] py-1 pl-4 pr-1 text-sm font-semibold text-[#20201E] transition-colors hover:bg-[#F7F5F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B49A70] sm:min-h-[48px] sm:gap-3 sm:pl-5 sm:text-[15px]"
          >
            <span className="whitespace-nowrap">Back to Home</span>
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#20201E] text-[#F7F5F0] transition-[rotate] duration-300 group-hover:-rotate-45 sm:h-10 sm:w-10"
            >
              <svg viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3 w-4">
                <path d="M0 7h18M12 1l6 6-6 6" />
              </svg>
            </span>
          </Link>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1 py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="mx-auto max-w-4xl rounded-2xl border border-[#D9D2C5] bg-[#FFFFFF] p-7 shadow-[0_24px_60px_-28px_rgba(32,32,30,0.18)] sm:p-12 lg:p-14">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#B49A70] text-[#20201E]"
              >
                <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3.5 8.5l3 3 6-7"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B49A70]">
                Consultation request received
              </p>
            </div>

            <h1 className="mt-6 text-[clamp(2rem,4vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#20201E]">
              Thank You.{" "}
              <span className="text-[#B49A70]">
                Your Villa Transformation Begins Here.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#77746D] sm:text-lg">
              Our Dubai villa renovation team has received your enquiry. A
              dedicated specialist will contact you shortly to arrange your
              complimentary site assessment and walk through your goals.
            </p>

            <ThankYouActions />

            <div className="mt-12 border-t border-[#D9D2C5] pt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B49A70]">
                What happens next
              </p>
              <ol className="mt-6 grid gap-5 sm:grid-cols-3">
                {NEXT_STEPS.map((step) => (
                  <li
                    key={step.number}
                    className="rounded-xl border border-[#D9D2C5] bg-[#F7F5F0] p-5"
                  >
                    <span className="text-sm font-semibold tabular-nums text-[#B49A70]">
                      {step.number}
                    </span>
                    <h2 className="mt-2 text-lg font-medium leading-snug text-[#20201E]">
                      {step.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#77746D]">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
