"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { COMPANY_INFO } from "@/data/campaignConfig";
import { trackWhatsAppClick } from "@/lib/analytics";

export const LAST_SUBMISSION_STORAGE_KEY = "richman_villa_last_submission";

export type NonPiiSubmissionSummary = {
  propertyType?: string;
  villaLocation?: string;
  renovationScope?: string;
  expectedBudget?: string;
  projectTimeline?: string;
};

const subscribe = () => () => {};

let cachedRaw: string | null = null;
let cachedParsed: NonPiiSubmissionSummary | null = null;

function getClientSummary(): NonPiiSubmissionSummary | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(LAST_SUBMISSION_STORAGE_KEY);
    if (!raw) return null;
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    cachedParsed = JSON.parse(raw) as NonPiiSubmissionSummary;
    return cachedParsed;
  } catch {
    return null;
  }
}

function getServerSummary(): NonPiiSubmissionSummary | null {
  return null;
}

export function ThankYouActions() {
  const summary = useSyncExternalStore(
    subscribe,
    getClientSummary,
    getServerSummary
  );

  const hasProjectDetails =
    summary?.propertyType && summary?.villaLocation && summary?.renovationScope;

  const whatsappPrefill = encodeURIComponent(
    hasProjectDetails
      ? `Hello Richman Interiors, I just submitted a villa consultation request (${summary.propertyType}, ${summary.villaLocation}, ${summary.renovationScope}).`
      : "Hello Richman Interiors, I just submitted a villa consultation request and would like to speak with your Dubai team."
  );

  return (
    <>
      {hasProjectDetails ? (
        <div className="mt-8 grid gap-4 border-y border-[#D9D2C5] py-6 sm:grid-cols-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#77746D]">
              Property
            </p>
            <p className="mt-1 text-base font-medium text-[#20201E]">
              {summary.propertyType} Villa
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#77746D]">
              Community
            </p>
            <p className="mt-1 text-base font-medium text-[#20201E]">
              {summary.villaLocation}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#77746D]">
              Scope
            </p>
            <p className="mt-1 text-base font-medium text-[#20201E]">
              {summary.renovationScope}
            </p>
          </div>
        </div>
      ) : null}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href={`${COMPANY_INFO.whatsappBaseUrl}?text=${whatsappPrefill}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick("thank_you_page")}
          className="group inline-flex min-h-[54px] items-center justify-between gap-5 rounded-full bg-[#B49A70] py-1.5 pl-6 pr-1.5 text-[15px] font-semibold text-[#20201E] transition-colors hover:bg-[#20201E] hover:text-[#F7F5F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B49A70]"
        >
          <span>Message on WhatsApp</span>
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#20201E] text-[#F7F5F0] transition-[rotate,background-color,color] duration-300 group-hover:-rotate-45 group-hover:bg-[#B49A70] group-hover:text-[#20201E]"
          >
            <svg
              viewBox="0 0 20 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-3.5 w-4"
            >
              <path d="M0 7h18M12 1l6 6-6 6" />
            </svg>
          </span>
        </a>

        <Link
          href="/"
          className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-[#D9D2C5] bg-[#FFFFFF] px-7 text-[15px] font-semibold text-[#20201E] transition-colors hover:border-[#20201E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20201E]"
        >
          Back to landing page
        </Link>
      </div>
    </>
  );
}
