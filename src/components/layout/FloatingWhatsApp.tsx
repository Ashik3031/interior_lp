"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { COMPANY_INFO } from "@/data/campaignConfig";
import { trackCTAClick, trackWhatsAppClick } from "@/lib/analytics";
import { AiChatWidget } from "./AiChatWidget";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

const whiteButtonClass =
  "flex h-11 w-11 items-center justify-center rounded-full border border-[#D9D2C5] bg-[#FFFFFF] text-[#20201E] shadow-[0_14px_32px_-8px_rgba(32,32,30,0.28)] transition-all duration-200 hover:scale-105 hover:border-[#B49A70] hover:bg-[#F7F5F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B49A70] sm:h-13 sm:w-13";

const whatsappButtonClass =
  "group widget-float-move flex h-11 w-11 items-center justify-center overflow-hidden rounded-[14px] bg-[#25D366] shadow-[0_14px_32px_-8px_rgba(37,211,102,0.45)] transition-shadow duration-200 hover:shadow-[0_16px_34px_-6px_rgba(37,211,102,0.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:h-13 sm:w-13";

export function FloatingWhatsApp() {
  const [stickyBarVisible, setStickyBarVisible] = useState(false);

  useEffect(() => {
    const formElement = document.getElementById("consultation-form");
    if (!formElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const isFormInView = entry.isIntersecting;
        const isAboveForm = entry.boundingClientRect.top > 0;
        setStickyBarVisible(!isFormInView && !isAboveForm);
      },
      { threshold: 0.1 }
    );

    observer.observe(formElement);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed right-4 z-40 flex flex-col items-end gap-2.5 transition-[bottom] duration-200 sm:right-6 sm:gap-3 lg:bottom-6 ${stickyBarVisible ? "bottom-[5.25rem]" : "bottom-4"
        }`}
    >
      <a
        href={COMPANY_INFO.phoneHref}
        aria-label="Call Richman Interiors"
        onClick={() => trackCTAClick("Call", "floating_widget")}
        className={whiteButtonClass}
      >
        <Image
          src={`${BASE_PATH}/images/call-widget-icon.png`}
          alt=""
          width={28}
          height={28}
          unoptimized
          className="widget-phone-move h-6 w-6 object-contain sm:h-7 sm:w-7"
        />
      </a>

      <a
        href={COMPANY_INFO.whatsappBaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Richman Interiors on WhatsApp"
        onClick={() => trackWhatsAppClick("floating_button")}
        className={whatsappButtonClass}
      >
        <Image
          src={`${BASE_PATH}/images/whatsapp-widget-icon.png`}
          alt=""
          width={52}
          height={52}
          unoptimized
          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
        />
      </a>

      <AiChatWidget
        buttonClassName={whiteButtonClass}
        stickyBarVisible={stickyBarVisible}
      />
    </div>
  );
}
