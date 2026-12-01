import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type BaseProps = {
  children: ReactNode;
  variant?: "primary" | "outline-dark" | "secondary";
  className?: string;
};

type ButtonElementProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorElementProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

const VARIANT_CLASSES: Record<NonNullable<BaseProps["variant"]>, string> = {
  primary:
    "bg-[#C4A15C] text-[#252522] hover:bg-[#AA8847] focus-visible:outline-[#252522]",
  "outline-dark":
    "border border-[#252522]/30 bg-transparent text-[#252522] hover:border-[#AA8847] hover:bg-[#EEE8DE]/70 focus-visible:outline-[#252522]",
  secondary:
    "bg-[#252522] text-[#F8F6F1] hover:bg-[#AA8847] hover:text-[#252522] focus-visible:outline-[#252522]",
};

export function Button({
  children,
  variant = "primary",
  className = "",
  ...rest
}: ButtonElementProps | AnchorElementProps) {
  const baseClasses =
    "group inline-flex min-h-[48px] items-center justify-center gap-3 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed";
  const combined = `${baseClasses} ${VARIANT_CLASSES[variant]} ${className}`;

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return (
      <a href={href} className={combined} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? "button"} className={combined} {...buttonProps}>
      {children}
    </button>
  );
}
