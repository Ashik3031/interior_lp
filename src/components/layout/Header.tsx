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

const LEFT_NAV_ITEMS = [
  { label: "Services", href: "#services", sectionId: "services" },
  { label: "Our process", href: "#our-process", sectionId: "our-process" },
  { label: "Communities", href: "#communities", sectionId: "communities" },
] as const;

const RIGHT_NAV_ITEM = {
  label: "FAQs",
  href: "#faqs",
  sectionId: "faqs",
} as const;

const ALL_NAV_ITEMS = [...LEFT_NAV_ITEMS, RIGHT_NAV_ITEM] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = ALL_NAV_ITEMS.map((item) =>
      document.getElementById(item.sectionId)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    for (const sec of sections) observer.observe(sec);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleBookClick = () => {
    setMenuOpen(false);
    trackCTAClick("Book Consultation", "header");
  };

  // The menu is for small screens only: close it if the window grows to desktop size.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => desktop.matches && setMenuOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  // Pill highlight for the section currently on screen.
  const navLinkClass = (isActive: boolean) =>
    `inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full px-3 text-[15px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white xl:px-4 xl:text-base ${isActive ? "bg-white/15 text-white" : "text-white/80 hover:bg-white/10 hover:text-white"
    }`;

  const bookClass =
    "group inline-flex shrink-0 items-center rounded-full bg-white font-semibold text-[#171918] transition-colors hover:bg-[#E9E9E7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

  return (
    <header
      className={`${sans.className} fixed inset-x-0 top-0 z-40 transition-[height] duration-300 ease-out ${scrolled || menuOpen ? "h-16" : "h-20"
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
        className={`absolute inset-0 -z-10 border-b transition-colors duration-300 ${menuOpen
            ? "border-white/10 bg-[#171918]"
            : scrolled
              ? "border-white/10 bg-[#171918]/90 backdrop-blur-md"
              : "border-transparent bg-gradient-to-b from-black/60 to-transparent"
          }`}
      />

      <div className="h-full px-4 sm:px-10 lg:px-8 xl:px-[5.27vw]">
        {/* Desktop 3-part layout: Left links | Centered Richman Logo | Right FAQs + CTA */}
        <div className="hidden h-full lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-4">
          <nav aria-label="Primary Left" className="justify-self-start">
            <ul className="flex items-center gap-1">
              {LEFT_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={activeSection === item.sectionId ? "location" : undefined}
                    className={navLinkClass(activeSection === item.sectionId)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#top"
            aria-label="Richman Interiors — Back to top"
            className="flex items-center gap-3 justify-self-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span className={`relative block shrink-0 transition-all duration-300 ${scrolled ? "h-10 w-10" : "h-12 w-12"}`}>
              <Image src={LOGO_SRC} alt="" fill priority sizes="48px" className="object-contain" style={LOGO_STYLE} />
            </span>
            <span className="flex flex-col items-start leading-none">
              <span className="font-serif text-[1.35rem] font-normal uppercase tracking-[0.24em] text-white xl:text-[1.75rem]">
                Richman
              </span>
              <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.34em] text-white/75 xl:text-[12.5px]">
                Interiors
              </span>
            </span>
          </a>

          <nav aria-label="Primary Right" className="flex items-center gap-3 justify-self-end">
            <a
              href={RIGHT_NAV_ITEM.href}
              aria-current={activeSection === RIGHT_NAV_ITEM.sectionId ? "location" : undefined}
              className={navLinkClass(activeSection === RIGHT_NAV_ITEM.sectionId)}
            >
              {RIGHT_NAV_ITEM.label}
            </a>

            <a href="#consultation-form" onClick={handleBookClick} className={`${bookClass} min-h-[48px] gap-3 py-1 pl-5 pr-1 text-[15px]`}>
              <span className="whitespace-nowrap">Book consultation</span>
              <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171918] text-white transition-[rotate] duration-300 group-hover:-rotate-45 motion-reduce:transition-none">
                <svg viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3 w-4">
                  <path d="M0 7h18M12 1l6 6-6 6" />
                </svg>
              </span>
            </a>
          </nav>
        </div>

        {/* Mobile layout: Logo left | Consultation CTA + Hamburger right */}
        <div className="flex h-full items-center justify-between gap-2 lg:hidden">
          <a
            href="#top"
            onClick={() => setMenuOpen(false)}
            aria-label="Richman Interiors — Back to top"
            className="flex min-w-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span className="relative block h-10 w-10 shrink-0">
              <Image src={LOGO_SRC} alt="" fill priority sizes="40px" className="object-contain" style={LOGO_STYLE} />
            </span>
            <span className="flex flex-col items-start leading-none">
              <span className="font-serif text-base font-normal leading-none uppercase tracking-[0.2em] text-white min-[390px]:text-lg sm:text-[1.4rem]">
                Richman
              </span>
              <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.3em] text-white/75 sm:text-[10.5px]">
                Interiors
              </span>
            </span>
          </a>

          <div className="flex shrink-0 items-center gap-2">
            <a href="#consultation-form" onClick={handleBookClick} className={`${bookClass} min-h-[42px] whitespace-nowrap px-4 text-sm`}>
              Book<span className="sr-only sm:not-sr-only">&nbsp;consultation</span>
            </a>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-[#171918] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {menuOpen ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-5 w-5"
                >
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-5 w-5"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Smooth mobile navigation drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        inert={!menuOpen || undefined}
        className={`fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-[#171918] text-white transition-[opacity,transform] duration-300 ease-out lg:hidden ${menuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
          }`}
      >
        <nav
          aria-label="Mobile Navigation"
          className="flex min-h-full flex-col justify-between px-6 py-8"
        >
          <ul className="divide-y divide-white/15 border-y border-white/15">
            {ALL_NAV_ITEMS.map((item, idx) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[72px] items-center justify-between py-4 text-3xl font-medium tracking-[-0.03em] transition-colors hover:text-white/60"
                >
                  <span>{item.label}</span>
                  <span className="text-sm font-medium tabular-nums text-white/45">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="pt-8">
            <a
              href="#consultation-form"
              onClick={handleBookClick}
              className={`${bookClass} min-h-[58px] w-full justify-center px-6 text-[17px]`}
            >
              Book consultation
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}