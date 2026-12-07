"use client";

import { COMPANY_INFO } from "@/data/campaignConfig";
import { trackCTAClick, trackWhatsAppClick } from "@/lib/analytics";
import { AiChatWidget } from "./AiChatWidget";

const whiteButtonClass =
  "flex h-11 w-11 items-center justify-center rounded-full border border-[#D9D2C5] bg-[#FFFFFF] text-[#20201E] shadow-[0_14px_32px_-8px_rgba(32,32,30,0.28)] transition-all duration-200 hover:scale-105 hover:border-[#B49A70] hover:bg-[#F7F5F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B49A70] sm:h-13 sm:w-13";

const whatsappButtonClass =
  "flex h-11 w-11 items-center justify-center rounded-full border border-[#25D366] bg-[#25D366] text-[#FFFFFF] shadow-[0_14px_32px_-8px_rgba(37,211,102,0.45)] transition-all duration-200 hover:scale-105 hover:border-[#1EBE5D] hover:bg-[#1EBE5D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:h-13 sm:w-13";

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-24 right-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:gap-3 lg:bottom-6">
      <a
        href={COMPANY_INFO.phoneHref}
        aria-label="Call Richman Interiors"
        onClick={() => trackCTAClick("Call", "floating_widget")}
        className={whiteButtonClass}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      </a>

      <a
        href={COMPANY_INFO.whatsappBaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Richman Interiors on WhatsApp"
        onClick={() => trackWhatsAppClick("floating_button")}
        className={whatsappButtonClass}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-5 w-5"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.8 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38Z" />
        </svg>
      </a>

      <AiChatWidget buttonClassName={whiteButtonClass} />
    </div>
  );
}
