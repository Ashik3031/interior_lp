"use client";

import Image from "next/image";
import { Instrument_Sans } from "next/font/google";
import { useEffect, useState } from "react";
import { trackCTAClick } from "@/lib/analytics";

const sans = Instrument_Sans({ subsets: ["latin"], display: "swap" });

// Needs res.cloudinary.com in next.config images.remotePatterns.
const LOGO_SRC =
  "https://res.cloudinary.com/dugtxybef/image/upload/v1796103752/Crisp_White_RTM_Crown_Monogram_qmvcig.png";

// The logo file has a grey checkerboard painted into it. This SVG filter hides the
// darker grey pixels and keeps the near-white crown.
// With a truly transparent logo file, delete the filter and both style props.
const LOGO_FILTER_ID = "rtm-logo-key";
const LOGO_STYLE = { filter: `url(#${LOGO_FILTER_ID})` };

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleBookClick = () => {
    trackCTAClick("Book Consultation", "header");
  };

  const bookClass =
    "group inline-flex shrink-0 items-center rounded-full bg-[#B49A70] font-semibold text-[#20201E] transition-colors hover:bg-[#F7F5F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B49A70]";

  return (
    <header
      className={`${sans.className} fixed inset-x-0 top-0 z-40 transition-[height] duration-300 ease-out ${scrolled ? "h-16" : "h-20"
        }`}
    >
      <svg aria-hidden="true" focusable="false" width="0" height="0" className="absolute">
        <filter id={LOGO_FILTER_ID} colorInterpolationFilters="sRGB">
          {/* Output white; brightness 70% or lower is clear, 86% or higher is solid. */}
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.329 4.47 0.451 0 -4.375"
            result="key"
          />
          <feComposite in="key" in2="SourceAlpha" operator="in" />
        </filter>
      </svg>

      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 border-b transition-colors duration-300 ${scrolled
          ? "border-[#D9D2C5]/15 bg-[#20201E]/92 backdrop-blur-md"
          : "border-transparent bg-gradient-to-b from-[#20201E]/65 to-transparent"
          }`}
      />

      <div className="flex h-full items-center justify-between gap-2 px-3 sm:gap-4 sm:px-10 lg:px-8 xl:px-[5.27vw]">
        <a
          href="#top"
          aria-label="Richman Interiors — Back to top"
          className="flex min-w-0 items-center gap-2 sm:gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <span
            className={`relative block shrink-0 transition-all duration-300 ${scrolled ? "h-9 w-9 sm:h-10 sm:w-10" : "h-9 w-9 sm:h-10 sm:w-10 lg:h-12 lg:w-12"
              }`}
          >
            <Image src={LOGO_SRC} alt="" fill priority sizes="48px" className="object-contain" style={LOGO_STYLE} />
          </span>
          <span className="flex flex-col items-start leading-none">
            <span className="font-serif text-sm font-normal leading-none uppercase tracking-[0.14em] text-white min-[390px]:text-base min-[390px]:tracking-[0.18em] sm:text-[1.35rem] sm:tracking-[0.2em] xl:text-[1.75rem]">
              Richman
            </span>
            <span className="mt-1 text-[8px] font-medium uppercase tracking-[0.26em] text-white/75 min-[390px]:text-[9px] min-[390px]:tracking-[0.3em] sm:text-[10px] xl:text-[12.5px]">
              Interiors
            </span>
          </span>
        </a>

        <a
          href="#consultation-form"
          onClick={handleBookClick}
          className={`${bookClass} min-h-[40px] shrink-0 gap-2 py-1 pl-3 pr-1 text-xs min-[390px]:pl-3.5 min-[390px]:text-[13px] sm:min-h-[48px] sm:gap-3 sm:pl-5 sm:text-[15px]`}
        >
          <span className="whitespace-nowrap">Book Consultation</span>
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#20201E] text-[#F7F5F0] transition-[rotate] duration-300 group-hover:-rotate-45 motion-reduce:transition-none sm:h-10 sm:w-10"
          >
            <svg viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3 w-4">
              <path d="M0 7h18M12 1l6 6-6 6" />
            </svg>
          </span>
        </a>
      </div>
    </header>
  );
}
