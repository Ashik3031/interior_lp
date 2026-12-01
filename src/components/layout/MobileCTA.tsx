"use client";

import { useEffect, useState } from "react";
import { trackCTAClick } from "@/lib/analytics";

export function MobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const formElement = document.getElementById("consultation-form");
    if (!formElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const isFormInView = entry.isIntersecting;
        const isAboveForm = entry.boundingClientRect.top > 0;
        setVisible(!isFormInView && !isAboveForm);
      },
      { threshold: 0.1 }
    );

    observer.observe(formElement);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E4DED4] bg-white/95 px-4 py-3 backdrop-blur-sm lg:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <a
        href="#consultation-form"
        onClick={() => trackCTAClick("BOOK YOUR CONSULTATION", "sticky_mobile")}
        className="flex min-h-[48px] w-full items-center justify-center bg-[#C4A15C] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#252522] transition-colors hover:bg-[#AA8847]"
      >
        BOOK YOUR CONSULTATION
      </a>
    </div>
  );
}
