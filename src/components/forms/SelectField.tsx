import type { ReactNode, SelectHTMLAttributes } from "react";

type SelectFieldProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> & {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
};

export function SelectField({
  id,
  label,
  error,
  required,
  className = "",
  children,
  ...selectProps
}: SelectFieldProps) {
  const errorId = error ? `${id}-error` : undefined;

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

      <div className="relative">
        <select
          id={id}
          required={required}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={errorId}
          className={`min-h-[44px] lg:min-h-[40px] w-full appearance-none rounded-[3px] border bg-white/90 px-3 py-1.5 pr-9 text-sm text-[#292824] transition-colors duration-150 focus-visible:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#B99754] ${error
              ? "border-[#9B2C2C] bg-[#FFF8F8]"
              : "border-[#E0D9CE] hover:border-[#B99754]"
            } ${className}`}
          {...selectProps}
        >
          {children}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B6760]"
        >
          <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {error ? (
        <p id={errorId} role="alert" className="text-[11px] font-medium leading-tight text-[#9B2C2C]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
