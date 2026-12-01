"use client";

import Image from "next/image";
import { useId, useState } from "react";

export type BeforeAfterComparisonProps = {
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
  initialPosition?: number;
  aspectRatio?: string;
  ariaLabel?: string;
  className?: string;
};

/**
 * Interactive, accessible Before & After comparison slider backed by a native range input.
 * Base layer shows BEFORE (left side); top layer shows AFTER clipped from the left so
 * dragging left reveals more AFTER and dragging right reveals more BEFORE.
 */
export function BeforeAfterComparison({
  beforeSrc,
  beforeAlt,
  afterSrc,
  afterAlt,
  beforeLabel = "BEFORE",
  afterLabel = "AFTER",
  initialPosition = 50,
  aspectRatio = "1672 / 941",
  ariaLabel = "Compare before and after villa interior",
  className = "",
}: BeforeAfterComparisonProps) {
  const sliderId = useId();
  const clampedInitial = Math.min(100, Math.max(0, initialPosition));
  const [position, setPosition] = useState<number>(clampedInitial);

  const afterVisiblePct = Math.round(100 - position);

  return (
    <div
      className={`relative w-full overflow-hidden select-none ${className}`}
      style={{ aspectRatio }}
    >
      <label htmlFor={sliderId} className="visually-hidden">
        {ariaLabel}
      </label>

      {/* Base layer: BEFORE */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={beforeSrc}
          alt={beforeAlt}
          fill
          sizes="(min-width: 1024px) 90vw, 100vw"
          className="object-cover object-center"
          draggable={false}
        />
      </div>

      {/* Top layer: AFTER revealed via CSS clip-path */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ clipPath: `inset(0 0 0 ${position}%)` }}
      >
        <Image
          src={afterSrc}
          alt={afterAlt}
          fill
          sizes="(min-width: 1024px) 90vw, 100vw"
          className="object-cover object-center"
          draggable={false}
        />
      </div>

      {/* Subtle corner labels */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-3 left-3 z-10 rounded-[2px] bg-[#171918]/72 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#F8F6F1] backdrop-blur-sm transition-opacity duration-200 sm:bottom-5 sm:left-5 sm:px-3 sm:py-1.5 sm:text-[11px] ${
          position < 12 ? "opacity-30" : "opacity-100"
        }`}
      >
        {beforeLabel}
      </span>

      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-3 right-3 z-10 rounded-[2px] bg-[#171918]/72 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#D5B576] backdrop-blur-sm transition-opacity duration-200 sm:bottom-5 sm:right-5 sm:px-3 sm:py-1.5 sm:text-[11px] ${
          position > 88 ? "opacity-30" : "opacity-100"
        }`}
      >
        {afterLabel}
      </span>

      {/* Native range input for pointer, touch, and keyboard interaction */}
      <input
        id={sliderId}
        type="range"
        min={0}
        max={100}
        step={0.1}
        value={position}
        aria-valuetext={`${afterVisiblePct}% After view visible`}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="compare-range peer absolute inset-0 z-20 m-0 h-full w-full cursor-ew-resize opacity-0"
      />

      {/* Vertical divider line and circular gold drag handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-10 -translate-x-1/2"
        style={{ left: `${position}%` }}
      >
        <div className="mx-auto h-full w-[2px] bg-[#B99754] shadow-[0_0_12px_rgba(0,0,0,0.4)]" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#B99754] bg-[#F8F6F1] text-[#292824] shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-transform duration-100 peer-hover:scale-105 peer-active:scale-95 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-[#B99754] sm:h-12 sm:w-12"
        style={{ left: `${position}%` }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="h-5 w-5 text-[#292824]"
        >
          <path
            d="M9 7l-4 5 4 5M15 7l4 5-4 5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
