"use client";

import Image from "next/image";
import Link from "next/link";
import { Instrument_Sans } from "next/font/google";
import { COMPANY_INFO } from "@/data/campaignConfig";
import { trackCTAClick, trackWhatsAppClick } from "@/lib/analytics";
import { Container } from "@/components/ui/Container";

const sans = Instrument_Sans({ subsets: ["latin"], display: "swap" });

// Same logo + filter as the Header (needs res.cloudinary.com in next.config images.remotePatterns).
// With a truly transparent logo file, delete the filter and the style prop.
const LOGO_SRC =
  "https://res.cloudinary.com/dugtxybef/image/upload/v1796103752/Crisp_White_RTM_Crown_Monogram_qmvcig.png";
const LOGO_FILTER_ID = "rtm-logo-key-footer";
const LOGO_STYLE = { filter: `url(#${LOGO_FILTER_ID})` };

const FOOTER_NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Our process", href: "/#our-process" },
  { label: "Communities", href: "/#communities" },
  { label: "FAQs", href: "/#faqs" },
] as const;

const SOCIAL_LINKS = [
  { label: "Instagram", href: COMPANY_INFO.socials.instagram },
  { label: "Facebook", href: COMPANY_INFO.socials.facebook },
  { label: "YouTube", href: COMPANY_INFO.socials.youtube },
] as const;

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B49A70]";

// Same pill treatment as the header nav links.
const pillLink = `-ml-3 inline-flex min-h-[40px] items-center rounded-full px-3 text-[15px] font-medium text-[#D9D2C5] transition-colors duration-200 hover:bg-white/10 hover:text-white ${focusRing}`;

const bookClass =
  "group inline-flex shrink-0 items-center rounded-full bg-[#B49A70] font-semibold text-[#20201E] transition-colors hover:bg-[#F7F5F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B49A70]";

export function Footer() {
  return (
    <footer
      className={`${sans.className} border-t border-[#D9D2C5]/15 bg-[#20201E] text-[#F7F5F0]`}
    >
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

      <Container className="py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand summary */}
          <div className="lg:col-span-5">
            <Link
              href="/#top"
              aria-label="Richman Interiors — Back to top"
              className={`inline-flex items-center gap-3 focus-visible:outline-offset-4 ${focusRing}`}
            >
              <span className="relative block h-12 w-12 shrink-0">
                <Image
                  src={LOGO_SRC}
                  alt=""
                  fill
                  sizes="48px"
                  className="object-contain"
                  style={LOGO_STYLE}
                />
              </span>
              <span className="flex flex-col items-start leading-none">
                <span className="font-serif text-[1.5rem] font-normal uppercase tracking-[0.24em] text-white">
                  Richman
                </span>
                <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.34em] text-white/75">
                  Interiors
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-[#D9D2C5]/80">
              Luxury villa renovation, bespoke interior design, and full
              design-to-handover execution across Dubai&apos;s premier villa
              communities.
            </p>

            <Link
              href="/#consultation-form"
              onClick={() => trackCTAClick("Book Consultation", "footer")}
              className={`${bookClass} mt-7 min-h-[48px] gap-3 py-1 pl-5 pr-1 text-[15px]`}
            >
              <span className="whitespace-nowrap">Book Consultation</span>
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#20201E] text-[#F7F5F0] transition-[rotate] duration-300 group-hover:-rotate-45 motion-reduce:transition-none"
              >
                <svg viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3 w-4">
                  <path d="M0 7h18M12 1l6 6-6 6" />
                </svg>
              </span>
            </Link>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="text-sm font-medium text-[#B49A70]">Explore</p>
            <ul className="mt-3 space-y-0.5">
              {FOOTER_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={pillLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact & Dubai studio */}
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#B49A70]">Dubai studio</p>
            <address className="mt-3 space-y-3 text-[15px] not-italic leading-relaxed text-[#D9D2C5]/85">
              <p>{COMPANY_INFO.address}</p>
              <p>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className={`font-medium text-white transition-colors hover:text-[#B49A70] ${focusRing}`}
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className={`text-[#D9D2C5] transition-colors hover:text-white ${focusRing}`}
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p className="pt-2">
                <a
                  href={COMPANY_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("footer")}
                  className={`inline-flex min-h-[44px] items-center rounded-full border border-[#B49A70]/60 px-5 text-sm font-semibold text-white transition-colors hover:bg-[#B49A70] hover:text-[#20201E] ${focusRing}`}
                >
                  Message on WhatsApp
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[#D9D2C5]/15 pt-6 text-xs text-[#77746D] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {COMPANY_INFO.legalDisplayName} — Luxury villa renovation,{" "}
            {COMPANY_INFO.city}, {COMPANY_INFO.country}.
          </p>
          <ul className="flex flex-wrap items-center gap-1 sm:-mr-3">
            {SOCIAL_LINKS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[40px] items-center rounded-full px-3 text-[13px] font-medium text-[#D9D2C5]/80 transition-colors hover:bg-white/10 hover:text-white ${focusRing}`}
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}