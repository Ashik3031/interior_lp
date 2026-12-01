"use client";

import { useId, useState } from "react";
import type { FAQItem } from "@/data/faqs";

type AccordionProps = {
  items: FAQItem[];
  defaultOpenId?: string;
};

export function Accordion({ items, defaultOpenId }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);
  const baseId = useId();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="border-t border-[#E4DED4]">
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id} className="border-b border-[#E4DED4]">
            <h3>
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="group flex w-full min-h-[56px] items-start justify-between gap-4 py-5 text-left transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4A15C] cursor-pointer sm:py-6"
              >
                <span className="flex items-baseline gap-3.5 pr-2">
                  <span className="font-sans text-xs font-semibold tabular-nums tracking-[0.16em] text-[#8A6B32]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-xl font-normal leading-snug text-[#252522] transition-colors duration-200 group-hover:text-[#AA8847] sm:text-2xl">
                    {item.question}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`relative mt-1.5 h-4 w-4 shrink-0 text-[#8A6B32] transition-transform duration-200 ${isOpen ? "rotate-45" : "rotate-0"
                    }`}
                >
                  <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-current" />
                  <span className="absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 bg-current" />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              data-open={isOpen ? "true" : "false"}
              inert={!isOpen || undefined}
              className="faq-panel"
            >
              <div className="overflow-hidden">
                <div
                  className="pb-6 pl-0 text-[15px] leading-[1.75] text-[#5B5852] sm:pl-8 sm:pb-7"
                  aria-hidden={!isOpen}
                >
                  {item.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx} className={pIdx > 0 ? "mt-3" : ""}>
                      {paragraph}
                    </p>
                  ))}

                  {item.bullets && item.bullets.length > 0 ? (
                    <ul className="mt-3.5 space-y-2 border-l border-[#C4A15C]/65 pl-4">
                      {item.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="text-[#252522]">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {item.closing ? (
                    <p className="mt-3.5">{item.closing}</p>
                  ) : null}

                  {item.note ? (
                    <p className="mt-3.5 border border-[#E4DED4] bg-[#EEE8DE]/80 px-4 py-3 text-sm font-medium text-[#252522]">
                      {item.note}
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
