import Image from "next/image";
import { Instrument_Sans } from "next/font/google";
import { HERO_COPY } from "@/data/campaignConfig";
import { HeroLeadForm } from "./HeroLeadForm";

const sans = Instrument_Sans({ subsets: ["latin"], display: "swap" });

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className={`${sans.className} relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#20201E] text-white lg:min-h-[max(660px,100svh)]`}
    >
      {/* Full-screen contemporary golden-hour Dubai villa architectural background */}
      <div className="absolute inset-0">
        <Image
          src="https://res.cloudinary.com/dugtxybef/image/upload/v1796379740/hero-villa-architecture_fj1n1x.jpg"
          alt="Contemporary luxury Dubai villa at twilight with cantilevered limestone architecture, floor-to-ceiling glass and infinity pool by Richman Interiors"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[68%_center] lg:object-center"
        />
        {/* Shade only where text sits, so the villa stays bright */}
        <div aria-hidden="true" className="absolute inset-0 bg-black/45 lg:bg-transparent lg:bg-gradient-to-r lg:from-black/75 lg:via-black/35 lg:to-transparent" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
      </div>

      {/* Main Hero Composition — vertically centered in available space below navbar */}
      <div className="relative z-10 flex flex-1 flex-col justify-center px-6 pb-12 pt-28 sm:px-10 sm:pb-14 sm:pt-32 lg:px-[5.27vw] lg:pb-14 lg:pt-28">
        <div className="my-auto grid items-center gap-8 py-4 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Left column: Editorial headline, paragraphs & CTA */}
          <div className="lg:col-span-6 xl:col-span-7">
            <div className="hero-animate-heading">
              <h1
                id="hero-heading"
                className="text-[clamp(2.5rem,min(4.6vw,9.5vh),6rem)] font-medium leading-[1] tracking-[-0.045em]"
              >
                <span className="block">Your Existing Villa.</span>
                A Completely New{" "}
                <span className="text-[#B49A70]">Experience.</span>
              </h1>
            </div>

            <div className="hero-animate-copy">
              <div className="mt-5 max-w-xl space-y-2 text-base leading-relaxed text-[#F7F5F0]/85 lg:text-lg">
                {HERO_COPY.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6">
                <a
                  href="#introduction"
                  className="group inline-flex min-h-[62px] items-center gap-6 rounded-full bg-[#B49A70] py-1.5 pl-7 pr-1.5 text-base font-semibold text-[#20201E] transition-colors hover:bg-[#F7F5F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B49A70]"
                >
                  <span>Explore the villa experience</span>
                  <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#20201E] text-[#F7F5F0] transition-[rotate] duration-300 group-hover:-rotate-45 motion-reduce:transition-none">
                    <svg viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3 w-5">
                      <path d="M0 6h18M13 1l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Compact floating two-step consultation panel */}
          <div className="hero-animate-form lg:col-span-6 lg:ml-auto lg:w-full lg:max-w-[460px] xl:col-span-5">
            <HeroLeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}