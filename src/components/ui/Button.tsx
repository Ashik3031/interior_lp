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
    "bg-[#B49A70] text-[#20201E] hover:bg-[#20201E] hover:text-[#F7F5F0] focus-visible:outline-[#20201E]",
  "outline-dark":
    "border border-[#D9D2C5] bg-transparent text-[#20201E] hover:border-[#B49A70] hover:bg-[#F7F5F0] focus-visible:outline-[#20201E]",
  secondary:
    "bg-[#20201E] text-[#F7F5F0] hover:bg-[#B49A70] hover:text-[#20201E] focus-visible:outline-[#20201E]",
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
