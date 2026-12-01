import type { InputHTMLAttributes } from "react";

type PhoneInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "id" | "type"
> & {
  id: string;
  label: string;
  error?: string;
  hint?: string;
};

export function PhoneInput({
  id,
  label,
  error,
  hint = "UAE (+971) or international number with country code",
  required,
  className = "",
  ...inputProps
}: PhoneInputProps) {
  const hintId = `${id}-hint`;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ");

  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={id}
        className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#292824]"
      >
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-1 text-[#99793D]">
            *
          </span>
        ) : null}
      </label>

      <span id={hintId} className="text-[10.5px] leading-tight text-[#6B6760]">
        {hint}
      </span>

      <input
        id={id}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        required={required}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        className={`min-h-[44px] lg:min-h-[40px] w-full rounded-[3px] border bg-white/90 px-3 py-1.5 text-sm text-[#292824] placeholder:text-[#7A756D] transition-colors duration-150 focus-visible:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#B99754] ${error
            ? "border-[#9B2C2C] bg-[#FFF8F8]"
            : "border-[#E0D9CE] hover:border-[#B99754]"
          } ${className}`}
        {...inputProps}
      />

      {error ? (
        <p id={errorId} role="alert" className="text-[11px] font-medium leading-tight text-[#9B2C2C]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
