"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function IntroductionMotion({ children }: { children: ReactNode }) {
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;

        gsap.registerPlugin(ScrollTrigger);
        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.utils.toArray<HTMLElement>("[data-reveal]", root).forEach((el) => {
                gsap.from(el, {
                    opacity: 0,
                    y: 32,
                    duration: 0.9,
                    ease: "power3.out",
                    clearProps: "transform,opacity",
                    scrollTrigger: { trigger: el, start: "top 90%", once: true },
                });
            });

            const image = root.querySelector<HTMLElement>("[data-image]");
            if (image) {
                gsap.fromTo(
                    image,
                    { scale: 1.12 },
                    {
                        scale: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: image.parentElement,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: true,
                        },
                    },
                );
            }
        });

        return () => mm.revert();
    }, []);

    return <div ref={rootRef}>{children}</div>;
}