"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Scroll movement: the villa rises while the clouds part, like the reference. */
export function HeroMotion({ children }: { children: ReactNode }) {
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;

        gsap.registerPlugin(ScrollTrigger);
        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const timeline = gsap.timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                    trigger: root,
                    start: "top top",
                    end: "bottom top",
                    scrub: 0.6,
                },
            });
            const q = gsap.utils.selector(root);

            timeline
                .to(q("[data-hero-text]"), { yPercent: -18, opacity: 0.15 }, 0)
                .to(q("[data-villa]"), { yPercent: -10, scale: 1.06 }, 0)
                .to(q("[data-cloud='left']"), { xPercent: -28, yPercent: -12 }, 0)
                .to(q("[data-cloud='right']"), { xPercent: 28, yPercent: -12 }, 0);
        });

        return () => mm.revert();
    }, []);

    return (
        <div ref={rootRef} className="flex flex-1 flex-col">
            {children}
        </div>
    );
}