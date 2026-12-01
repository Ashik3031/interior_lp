"use client";

import Image from "next/image";
import { Instrument_Sans } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { RENOVATION_SERVICES } from "@/data/services";

const sans = Instrument_Sans({ subsets: ["latin"], display: "swap" });

const MUTED = "text-[#77746D]";
const EASE = "ease-[cubic-bezier(.2,.7,.1,1)]";

const HEADING_LINES = [
  { text: "Every space.", muted: false },
  { text: "Every detail.", muted: false },
  { text: "One complete transformation.", muted: true },
];

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={`h-3.5 w-5 shrink-0 ${className}`}
    >
      <path d="M0 7h18M12 1l6 6-6 6" />
    </svg>
  );
}

export function RenovationServices() {
  const headerRef = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const [headerIn, setHeaderIn] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // One-shot reveals: heading lines + each card's clip-path entrance.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          if (e.target === headerRef.current) setHeaderIn(true);
          else (e.target as HTMLElement).dataset.in = "true";
          io.unobserve(e.target);
        });
      },
      { threshold: 0.15 }
    );
    if (headerRef.current) io.observe(headerRef.current);
    items.current.forEach((li) => li && io.observe(li));

    // Scroll-scrubbed depth: pinned cards recede as the next one slides over.
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;

      items.current.forEach((li, i) => {
        if (!li) return;
        const r = li.getBoundingClientRect();
        if (reduce) return;

        const card = li.firstElementChild as HTMLElement;
        const t = (r.top + r.height / 2 - vh / 2) / vh;
        card.style.setProperty(
          "--py",
          `${Math.max(-1, Math.min(1, t)) * -6}%`
        );

        const next = items.current[i + 1];
        let p = 0;
        if (next) {
          const pin = parseFloat(getComputedStyle(li).top) || 0;
          const d = next.getBoundingClientRect().top - pin;
          p = Math.min(1, Math.max(0, 1 - d / r.height));
        }
        card.style.setProperty("--p", p.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    if (reduce) {
      items.current.forEach((li) => li && (li.dataset.in = "true"));
      setHeaderIn(true);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className={`${sans.className} bg-[#F7F5F0] py-20 text-[#20201E] lg:py-32`}
    >
      <div className="grid gap-12 px-6 sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-[5.27vw]">
        {/* Left rail: pinned on desktop, doubles as a live index */}
        <div className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:self-start">
          <div ref={headerRef}>
            <h2
              id="services-heading"
              className="text-[clamp(2.5rem,3.9vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.035em]"
            >
              {HEADING_LINES.map((line, i) => (
                <span key={line.text} className="block overflow-hidden pb-[0.08em]">
                  <span
                    style={{ transitionDelay: `${i * 110}ms` }}
                    className={`block transition-transform duration-1000 ${EASE} motion-reduce:transition-none ${headerIn ? "translate-y-0" : "translate-y-[110%]"
                      } ${line.muted ? MUTED : ""}`}
                  >
                    {line.text}
                  </span>
                </span>
              ))}
            </h2>

            <p
              style={{ transitionDelay: "420ms" }}
              className={`mt-8 max-w-[34ch] text-xl font-medium leading-snug tracking-[-0.02em] transition-all duration-1000 ${EASE} motion-reduce:transition-none ${headerIn ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
            >
              Six disciplines, one team{" "}
              <span className={MUTED}>
                reworking every room of your villa with the same materials and
                the same hands.
              </span>
            </p>
          </div>

          <a
            href="#consultation-form"
            className="group mt-9 inline-flex h-14 items-center gap-4 rounded-full bg-[#20201E] pl-8 pr-7 text-[17px] font-medium text-white transition-colors duration-300 hover:bg-[#B49A70] hover:text-[#20201E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20201E]"
          >
            Discuss your villa scope
            <Arrow className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
          </a>
        </div>

        {/* Stacking cards */}
        <ul
          role="list"
          className="relative [--stack-top:5.5rem] lg:[--stack-top:7rem]"
        >
          {RENOVATION_SERVICES.map((service, i) => (
            <li
              key={service.number}
              id={`service-${service.number}`}
              ref={(el) => {
                items.current[i] = el;
              }}
              style={{ top: `calc(var(--stack-top) + ${i * 14}px)` }}
              className="group/li sticky scroll-mt-24 pb-6"
            >
              <article
                style={{
                  transform: "scale(calc(1 - var(--p, 0) * 0.07))",
                  transformOrigin: "50% 0%",
                }}
                className={`group/card relative isolate flex h-[min(72vh,620px)] min-h-[440px] flex-col justify-between overflow-hidden rounded-[2rem] p-7 text-white will-change-transform [clip-path:inset(6%_3%_round_2rem)] transition-[clip-path] duration-[1200ms] ${EASE} group-data-[in=true]/li:[clip-path:inset(0%_0%_round_2rem)] motion-reduce:transition-none lg:p-10`}
              >
                {/* Parallax layer */}
                <div
                  aria-hidden="false"
                  style={{
                    transform: "translate3d(0, var(--py, 0%), 0) scale(1.14)",
                  }}
                  className="absolute inset-0 -z-20 will-change-transform"
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className={`object-cover transition-transform duration-[900ms] ${EASE} group-hover/card:scale-[1.04] motion-reduce:transition-none`}
                  />
                </div>

                {/* Legibility scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/5 to-black/75"
                />
                {/* Recede veil: darkens as the next card covers this one */}
                <div
                  aria-hidden="true"
                  style={{ opacity: "calc(var(--p, 0) * 0.6)" }}
                  className="absolute inset-0 -z-10 bg-[#20201E]"
                />

                <span className="inline-flex w-fit items-center rounded-full border border-white/35 px-3.5 py-1 text-sm font-medium tabular-nums backdrop-blur-sm">
                  {service.number}
                </span>

                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <h3 className="max-w-[12ch] text-[clamp(2.25rem,3.6vw,4.25rem)] font-medium leading-[1.04] tracking-[-0.03em]">
                      {service.title}
                    </h3>
                    <p className="mt-5 max-w-[38ch] text-base leading-relaxed text-white/85">
                      {service.description}
                    </p>
                  </div>

                  {/* Whole card is clickable through the single after: overlay */}
                  <a
                    href="#consultation-form"
                    className="inline-flex h-14 w-fit shrink-0 items-center overflow-hidden rounded-full bg-white text-[#20201E] transition-colors duration-300 after:absolute after:inset-0 group-hover/card:bg-[#B49A70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <span
                      className={`whitespace-nowrap pl-7 text-[17px] font-semibold transition-all duration-500 ${EASE} max-w-[10rem] opacity-100 lg:max-w-0 lg:pl-0 lg:opacity-0 lg:group-hover/card:max-w-[10rem] lg:group-hover/card:pl-7 lg:group-hover/card:opacity-100 lg:group-focus-within/card:max-w-[10rem] lg:group-focus-within/card:pl-7 lg:group-focus-within/card:opacity-100 motion-reduce:transition-none`}
                    >
                      Enquire
                      <span className="sr-only"> about {service.title}</span>
                    </span>
                    <span className="grid h-14 w-14 shrink-0 place-items-center">
                      <Arrow className="transition-transform duration-500 group-hover/card:translate-x-0.5 motion-reduce:transition-none" />
                    </span>
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}