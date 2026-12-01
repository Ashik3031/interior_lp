import type { ReactNode } from "react";

type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  headingAs?: "h2" | "h3";
  children?: ReactNode;
};

export function SectionHeading({
  id,
  eyebrow,
  heading,
  description,
  align = "left",
  className = "",
  headingAs = "h2",
  children,
}: SectionHeadingProps) {
  const HeadingTag = headingAs;
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`${alignment} ${className}`}>
      {eyebrow ? (
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8A6B32]">
          {eyebrow}
        </p>
      ) : null}
      <HeadingTag
        id={id}
        className="mt-3 font-serif text-3xl font-light uppercase leading-[1.06] tracking-[-0.015em] text-[#252522] sm:text-4xl lg:text-[2.85rem]"
      >
        {heading}
      </HeadingTag>
      {description ? (
        <p
          className={`mt-5 max-w-2xl text-base leading-[1.7] text-[#5B5852] ${align === "center" ? "mx-auto" : ""
            }`}
        >
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}
