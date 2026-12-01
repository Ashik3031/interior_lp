"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Lightweight progressive scroll-reveal wrapper for IntroductionSection.
 * Leaves initial SSR markup visible and respects prefers-reduced-motion.
 */
export function IntroductionMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const frameEls = Array.from(
      root.querySelectorAll<HTMLElement>("[data-frame]")
    );
    const textBlocks = Array.from(
      root.querySelectorAll<HTMLElement>("[data-text-reveal]")
    );

    let mm: gsap.MatchMedia | undefined;
    if (frameEls.length > 0 || textBlocks.length > 0) {
      gsap.registerPlugin(ScrollTrigger);
      mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        for (const frame of frameEls) {
          gsap.fromTo(
            frame,
            { clipPath: "inset(10% 10% 6% 10% round 32px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top 85%",
                end: "top 15%",
                scrub: 0.5,
              },
            }
          );
        }

        for (const block of textBlocks) {
          const words = Array.from(
            block.querySelectorAll<HTMLElement>("[data-word]")
          );
          if (words.length === 0) continue;
          const delay = Number(block.dataset.delay ?? "0");
          gsap.fromTo(
            words,
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.55,
              delay,
              stagger: 0.015,
              ease: "power3.out",
              scrollTrigger: {
                trigger: block,
                start: "top 95%",
                once: true,
              },
            }
          );
        }
      });
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      return () => {
        mm?.revert();
      };
    }

    const revealEls = Array.from(
      root.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    const lineEls = Array.from(
      root.querySelectorAll<HTMLElement>("[data-line]")
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          if (el.hasAttribute("data-line")) {
            el.style.transform = "scaleX(1)";
          } else {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
          }
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    for (const el of revealEls) {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        el.style.opacity = "0";
        el.style.transform = "translateY(14px)";
        el.style.transition =
          "opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)";
        observer.observe(el);
      }
    }

    for (const el of lineEls) {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        el.style.transformOrigin = "left center";
        el.style.transform = "scaleX(0)";
        el.style.transition =
          "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)";
        observer.observe(el);
      }
    }

    return () => {
      observer.disconnect();
      mm?.revert();
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
