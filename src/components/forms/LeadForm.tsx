"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CAMPAIGN_CONFIG, COMPANY_INFO, HERO_COPY } from "@/data/campaignConfig";
import {
  ALL_DUBAI_COMMUNITY_GROUPS,
  EXPECTED_BUDGET_OPTIONS,
  PROJECT_TIMELINE_OPTIONS,
  PROPERTY_TYPE_OPTIONS,
  RENOVATION_SCOPE_OPTIONS,
} from "@/data/communities";
import {
  captureCampaignAttribution,
  trackLeadSubmission,
  trackWhatsAppClick,
} from "@/lib/analytics";
import {
  STEP_ONE_FIELDS,
  STEP_TWO_FIELDS,
  normalizePhoneNumber,
  sanitizeText,
  validateLeadField,
  validateLeadFields,
  type LeadFieldName,
  type LeadFormErrors,
  type LeadFormValues,
  type VillaLead,
} from "@/lib/validation";

const INITIAL_VALUES: LeadFormValues = {
  fullName: "",
  email: "",
  phoneNumber: "",
  villaLocation: "",
  propertyType: "4BR",
  renovationScope: "Full Villa",
  expectedBudget: "",
  projectTimeline: "1–3 months",
  honeypot: "",
};

type FormStep = 1 | 2;

type SubmissionStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; lead: VillaLead; persistedToCrm: boolean }
  | { state: "error"; message: string };

/* ---------- Design tokens (single place to tweak the look) ---------- */
const cardClass =
  "rounded-2xl border border-[#D9D2C5] bg-[#FFFFFF] p-5 text-[#20201E] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] sm:p-6";

const labelClass = "mb-1.5 block text-[12px] font-medium text-[#20201E]";

const inputBase =
  "w-full rounded-xl border bg-[#F7F5F0] px-4 py-3 text-sm text-[#20201E] placeholder:text-[#77746D] outline-none transition-colors";
const inputOk =
  "border-[#D9D2C5] focus:border-[#B49A70] focus:ring-1 focus:ring-[#B49A70]";
const inputErr =
  "border-[#C0392B] focus:border-[#C0392B] focus:ring-1 focus:ring-[#C0392B]";

const chipBase =
  "flex min-h-[42px] cursor-pointer flex-col items-center justify-center rounded-full border px-3 py-1 text-center text-xs font-medium leading-tight transition-colors duration-150 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#B49A70]";
const chipOn = "border-[#20201E] bg-[#20201E] text-[#F7F5F0]";
const chipOff =
  "border-[#D9D2C5] bg-[#FFFFFF] text-[#20201E] hover:border-[#B49A70]";

const pillPrimary =
  "group relative flex min-h-[48px] w-full items-center rounded-full bg-[#B49A70] pl-5 pr-1.5 text-sm font-semibold text-[#20201E] transition-colors hover:bg-[#20201E] hover:text-[#F7F5F0] disabled:cursor-not-allowed disabled:opacity-60";
const pillOutline =
  "flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#D9D2C5] bg-[#FFFFFF] px-5 text-sm font-semibold text-[#20201E] transition-colors hover:border-[#B49A70] disabled:cursor-not-allowed disabled:opacity-60";

/* ---------- Small presentational helpers ---------- */
function ArrowBadge() {
  return (
    <span
      aria-hidden="true"
      className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#20201E] text-[#F7F5F0] transition-colors group-hover:bg-[#B49A70] group-hover:text-[#20201E]"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M3 8h10M9 4l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function RequiredMark() {
  return (
    <span aria-hidden="true" className="ml-0.5 text-[#B49A70]">
      *
    </span>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1 text-[11px] leading-tight text-[#C0392B]">
      {message}
    </p>
  );
}

function ProgressBar({ step }: { step: FormStep }) {
  return (
    <nav aria-label="Consultation progress" className="mb-5">
      <ol className="grid grid-cols-2 gap-2">
        {[
          { n: 1, label: "Your details" },
          { n: 2, label: "Project details" },
        ].map(({ n, label }) => {
          const active = step >= n;
          return (
            <li key={n} aria-current={step === n ? "step" : undefined}>
              <span
                aria-hidden="true"
                className={`block h-[3px] w-full rounded-full transition-colors duration-300 ${active ? "bg-[#B49A70]" : "bg-[#D9D2C5]"
                  }`}
              />
              <span
                className={`mt-2 block text-[11px] ${step === n ? "font-medium text-[#20201E]" : "text-[#77746D]"
                  }`}
              >
                <span className="mr-1.5 tabular-nums">0{n}</span>
                {label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

type TextFieldProps = {
  id: string;
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  enterKeyHint?: React.HTMLAttributes<HTMLInputElement>["enterKeyHint"];
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
};

function TextField({
  id,
  name,
  label,
  onChange,
  error,
  ...rest
}: TextFieldProps) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        <RequiredMark />
      </label>
      <input
        id={id}
        name={name}
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputBase} ${error ? inputErr : inputOk}`}
        {...rest}
      />
      <div id={`${id}-error`}>
        <FieldError message={error} />
      </div>
    </div>
  );
}

type SelectBoxProps = {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
  children: React.ReactNode;
};

function SelectBox({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  children,
}: SelectBoxProps) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        <RequiredMark />
      </label>
      <select
        id={id}
        name={name}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${inputBase} ${error ? inputErr : inputOk} ${value ? "" : "text-[#20201E]"
          }`}
      >
        {children}
      </select>
      <div id={`${id}-error`}>
        <FieldError message={error} />
      </div>
    </div>
  );
}

/* ---------- Main component ---------- */
export function LeadForm() {
  const formHeadingId = useId();
  const baseId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const stepTwoFocusRef = useRef<HTMLDivElement>(null);
  const stepOneFocusRef = useRef<HTMLDivElement>(null);
  const loadedAtRef = useRef<number>(0);
  const leadIdRef = useRef<string | null>(null);
  const pendingSavePromiseRef = useRef<Promise<string | null> | null>(null);

  const [step, setStep] = useState<FormStep>(1);
  const [leadId, setLeadId] = useState<string | null>(null);
  const [values, setValues] = useState<LeadFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<LeadFieldName, boolean>>
  >({});
  const [status, setStatus] = useState<SubmissionStatus>({ state: "idle" });

  useEffect(() => {
    loadedAtRef.current = Date.now();
    captureCampaignAttribution();

    const handleCommunityPick = (event: Event) => {
      const customEvent = event as CustomEvent<{ community?: string }>;
      const community = customEvent.detail?.community;
      if (!community) return;

      setValues((prev) => ({ ...prev, villaLocation: community }));
      setErrors((prev) => ({ ...prev, villaLocation: undefined }));
      setTouched((prev) => ({ ...prev, villaLocation: true }));
      setStep(1);
    };

    window.addEventListener("richman:select-community", handleCommunityPick);
    return () => {
      window.removeEventListener(
        "richman:select-community",
        handleCommunityPick
      );
    };
  }, []);

  const updateField = (field: LeadFieldName, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      const nextError = validateLeadField(field, value);
      setErrors((prev) => ({ ...prev, [field]: nextError }));
    }
  };

  const handleBlur = (field: LeadFieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldError = validateLeadField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: fieldError }));
  };

  const focusFirstInvalid = (
    nextErrors: LeadFormErrors,
    fields: LeadFieldName[]
  ) => {
    const firstKey = fields.find((key) => Boolean(nextErrors[key]));
    if (!firstKey || !formRef.current) return;

    const target = formRef.current.querySelector<HTMLElement>(
      `[name="${firstKey}"]`
    );
    target?.focus();
  };

  const buildSanitizedPayload = (
    targetStatus: "pending" | "submitted",
    resolvedLeadId?: string | null
  ): VillaLead => {
    const attribution = captureCampaignAttribution();
    const effectiveLeadId =
      resolvedLeadId !== undefined
        ? resolvedLeadId
        : (leadIdRef.current ?? leadId);
    return {
      leadId: effectiveLeadId ?? undefined,
      status: targetStatus,
      fullName: sanitizeText(values.fullName),
      email: sanitizeText(values.email).toLowerCase(),
      phoneNumber: normalizePhoneNumber(values.phoneNumber),
      villaLocation: values.villaLocation,
      propertyType: targetStatus === "submitted" ? values.propertyType : "",
      renovationScope:
        targetStatus === "submitted" ? values.renovationScope : "",
      expectedBudget: targetStatus === "submitted" ? values.expectedBudget : "",
      projectTimeline:
        targetStatus === "submitted" ? values.projectTimeline : "",
      source: attribution.utm_source || "dubai-villa-landing-page",
      submittedAt: new Date().toISOString(),
      attribution,
    };
  };

  const handleContinueStepOne = () => {
    if (status.state === "submitting") return;

    const sanitizedValues: LeadFormValues = {
      ...values,
      fullName: sanitizeText(values.fullName),
      email: sanitizeText(values.email).toLowerCase(),
    };
    const stepOneErrors = validateLeadFields(sanitizedValues, STEP_ONE_FIELDS);
    if (Object.keys(stepOneErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...stepOneErrors }));
      setTouched((prev) => ({
        ...prev,
        fullName: true,
        email: true,
        phoneNumber: true,
        villaLocation: true,
      }));
      focusFirstInvalid(stepOneErrors, STEP_ONE_FIELDS);
      return;
    }

    // Advance immediately so network latency never blocks Continue
    setStatus({ state: "idle" });
    setStep(2);

    window.requestAnimationFrame(() => {
      stepTwoFocusRef.current?.focus({ preventScroll: true });
    });

    const currentLeadId = leadIdRef.current ?? leadId;
    const pendingPayload = buildSanitizedPayload("pending", currentLeadId);

    const savePromise = fetch(CAMPAIGN_CONFIG.leadEndpoint, {
      method: currentLeadId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...pendingPayload, _hp: values.honeypot }),
    })
      .then(async (response) => {
        if (!response.ok) return null;
        const result = (await response.json().catch(() => ({}))) as {
          leadId?: string;
        };
        if (result.leadId) {
          leadIdRef.current = result.leadId;
          setLeadId(result.leadId);
          return result.leadId;
        }
        return currentLeadId;
      })
      .catch(() => null);

    pendingSavePromiseRef.current = savePromise;
  };

  const handleBackToStepOne = () => {
    setStatus({ state: "idle" });
    setStep(1);
    window.requestAnimationFrame(() => {
      stepOneFocusRef.current?.focus({ preventScroll: true });
    });
  };

  const handleSubmitStepTwo = async () => {
    if (status.state === "submitting") return;

    if (values.honeypot.trim().length > 0) return;
    if (Date.now() - loadedAtRef.current < 800) {
      setStatus({
        state: "error",
        message: "Please review your details and submit again.",
      });
      return;
    }

    const stepTwoErrors = validateLeadFields(values, STEP_TWO_FIELDS);
    if (Object.keys(stepTwoErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...stepTwoErrors }));
      setTouched((prev) => ({
        ...prev,
        propertyType: true,
        renovationScope: true,
        expectedBudget: true,
        projectTimeline: true,
      }));
      focusFirstInvalid(stepTwoErrors, STEP_TWO_FIELDS);
      return;
    }

    setStatus({ state: "submitting" });

    let resolvedLeadId = leadIdRef.current ?? leadId;
    if (!resolvedLeadId && pendingSavePromiseRef.current) {
      resolvedLeadId = await pendingSavePromiseRef.current;
    }

    const finalPayload = buildSanitizedPayload("submitted", resolvedLeadId);

    try {
      const response = await fetch(CAMPAIGN_CONFIG.leadEndpoint, {
        method: resolvedLeadId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...finalPayload, _hp: values.honeypot }),
      });

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(
          body?.error || "We could not submit your enquiry right now."
        );
      }

      const result = (await response.json().catch(() => ({}))) as {
        leadId?: string;
        persistedToCrm?: boolean;
      };

      const completedLead: VillaLead = {
        ...finalPayload,
        leadId: result.leadId ?? finalPayload.leadId,
      };

      trackLeadSubmission(completedLead);
      setStatus({
        state: "success",
        lead: completedLead,
        persistedToCrm: Boolean(result.persistedToCrm),
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "An unexpected error occurred while submitting your enquiry.";
      setStatus({
        state: "error",
        message: `${message} Please try again or reach us directly on WhatsApp (${COMPANY_INFO.phoneDisplay}).`,
      });
    }
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step === 1) {
      handleContinueStepOne();
    } else {
      await handleSubmitStepTwo();
    }
  };

  /* ---------- Success state ---------- */
  if (status.state === "success") {
    const whatsappPrefill = encodeURIComponent(
      `Hello Richman Interiors, I just submitted a villa consultation request (${status.lead.propertyType}, ${status.lead.villaLocation}, ${status.lead.renovationScope}).`
    );

    return (
      <div role="status" aria-live="polite" className={cardClass}>
        <span
          aria-hidden="true"
          className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#B49A70] text-[#20201E]"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M3.5 8.5l3 3 6-7"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        <p className="text-[12px] text-[#77746D]">
          Consultation request received
        </p>
        <h2 className="mt-1 text-[1.65rem] font-medium leading-tight tracking-tight text-[#20201E]">
          Thank you, {status.lead.fullName}.
        </h2>
        <p className="mt-3 text-[13px] leading-relaxed text-[#77746D]">
          Our villa renovation team has received your enquiry for your{" "}
          <strong className="font-semibold text-[#20201E]">
            {status.lead.propertyType}
          </strong>{" "}
          property in{" "}
          <strong className="font-semibold text-[#20201E]">
            {status.lead.villaLocation}
          </strong>{" "}
          ({status.lead.renovationScope}).
        </p>

        <div className="mt-5 rounded-xl border border-[#D9D2C5] bg-[#F7F5F0] p-4 text-[13px] leading-relaxed text-[#77746D]">
          <p className="font-semibold text-[#20201E]">Next step</p>
          <p className="mt-1">
            A dedicated renovation specialist will contact you on{" "}
            <span className="font-semibold text-[#20201E]">
              {status.lead.phoneNumber}
            </span>{" "}
            to arrange your complimentary site assessment and discuss your
            requirements.
          </p>
        </div>

        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={`${COMPANY_INFO.whatsappBaseUrl}?text=${whatsappPrefill}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("form_thank_you")}
            className={pillPrimary}
          >
            <span>Message on WhatsApp</span>
            <ArrowBadge />
          </a>
          <button
            type="button"
            className={pillOutline}
            onClick={() => {
              setValues(INITIAL_VALUES);
              setErrors({});
              setTouched({});
              leadIdRef.current = null;
              pendingSavePromiseRef.current = null;
              setLeadId(null);
              setStep(1);
              setStatus({ state: "idle" });
            }}
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  const isBusy = status.state === "submitting";

  /* ---------- Form ---------- */
  return (
    <div className={cardClass}>
      <ProgressBar step={step} />

      <div className="mb-4">
        <h2
          id={formHeadingId}
          className="text-[1.35rem] font-medium leading-tight tracking-tight text-[#20201E]"
        >
          {HERO_COPY.formHeading}
        </h2>
        <p className="mt-1.5 text-xs leading-snug text-[#77746D]">
          {HERO_COPY.formDescription}
        </p>
      </div>

      <form
        ref={formRef}
        onSubmit={handleFormSubmit}
        noValidate
        aria-labelledby={formHeadingId}
      >
        {/* Honeypot anti-spam field */}
        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor={`${baseId}-hp`}>Leave blank</label>
          <input
            id={`${baseId}-hp`}
            name="contact_hp_token"
            type="text"
            tabIndex={-1}
            autoComplete="new-password"
            data-lpignore="true"
            data-1p-ignore="true"
            data-bwignore="true"
            value={values.honeypot}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, honeypot: e.target.value }))
            }
          />
        </div>

        {step === 1 ? (
          <div
            key="step-1"
            ref={stepOneFocusRef}
            tabIndex={-1}
            className="form-step-enter space-y-3.5 focus:outline-none"
          >
            <TextField
              id={`${baseId}-fullName`}
              name="fullName"
              label="Full name"
              type="text"
              autoComplete="name"
              enterKeyHint="next"
              placeholder="Enter your full name"
              value={values.fullName}
              onChange={(v) => updateField("fullName", v)}
              onBlur={() => handleBlur("fullName")}
              error={touched.fullName ? errors.fullName : undefined}
            />

            <TextField
              id={`${baseId}-email`}
              name="email"
              label="Email address"
              type="email"
              autoComplete="email"
              enterKeyHint="next"
              placeholder="name@example.com"
              value={values.email}
              onChange={(v) => updateField("email", v)}
              onBlur={() => handleBlur("email")}
              error={touched.email ? errors.email : undefined}
            />

            <TextField
              id={`${baseId}-phoneNumber`}
              name="phoneNumber"
              label="Phone number"
              type="tel"
              autoComplete="tel"
              enterKeyHint="next"
              placeholder="+971 52 193 4887"
              value={values.phoneNumber}
              onChange={(v) => updateField("phoneNumber", v)}
              onBlur={() => handleBlur("phoneNumber")}
              error={touched.phoneNumber ? errors.phoneNumber : undefined}
            />

            <SelectBox
              id={`${baseId}-villaLocation`}
              name="villaLocation"
              label="Villa location"
              value={values.villaLocation}
              onChange={(v) => updateField("villaLocation", v)}
              onBlur={() => handleBlur("villaLocation")}
              error={touched.villaLocation ? errors.villaLocation : undefined}
            >
              <option value="">Select your Dubai villa community</option>
              {ALL_DUBAI_COMMUNITY_GROUPS.map((group) => (
                <optgroup key={group.category} label={group.category}>
                  {group.communities.map((community) => (
                    <option key={community} value={community}>
                      {community}
                    </option>
                  ))}
                </optgroup>
              ))}
              <option value="Other Dubai Community">
                Other Dubai Community
              </option>
            </SelectBox>
          </div>
        ) : (
          <div
            key="step-2"
            ref={stepTwoFocusRef}
            tabIndex={-1}
            className="form-step-enter space-y-3.5 focus:outline-none"
          >
            {/* Property type */}
            <fieldset>
              <legend className={labelClass}>
                Property type
                <RequiredMark />
              </legend>
              <div className="grid grid-cols-4 gap-1.5">
                {PROPERTY_TYPE_OPTIONS.map((option) => {
                  const inputId = `${baseId}-property-${option.value}`;
                  const isSelected = values.propertyType === option.value;
                  return (
                    <div key={option.value} className="relative">
                      <input
                        id={inputId}
                        type="radio"
                        name="propertyType"
                        value={option.value}
                        checked={isSelected}
                        onChange={(e) =>
                          updateField("propertyType", e.target.value)
                        }
                        className="peer visually-hidden"
                      />
                      <label
                        htmlFor={inputId}
                        className={`${chipBase} ${isSelected ? chipOn : chipOff}`}
                      >
                        <span>{option.label}</span>
                        {option.featured ? (
                          <span
                            className={`text-[9px] font-normal leading-none ${isSelected ? "text-[#B49A70]" : "text-[#77746D]"
                              }`}
                          >
                            Villa
                          </span>
                        ) : null}
                      </label>
                    </div>
                  );
                })}
              </div>
              {touched.propertyType ? (
                <FieldError message={errors.propertyType} />
              ) : null}
            </fieldset>

            {/* Renovation scope */}
            <fieldset>
              <legend className={labelClass}>
                Renovation scope
                <RequiredMark />
              </legend>
              <div className="grid grid-cols-2 gap-1.5">
                {RENOVATION_SCOPE_OPTIONS.map((option) => {
                  const inputId = `${baseId}-scope-${option.value}`;
                  const isSelected = values.renovationScope === option.value;
                  return (
                    <div key={option.value}>
                      <input
                        id={inputId}
                        type="radio"
                        name="renovationScope"
                        value={option.value}
                        checked={isSelected}
                        onChange={(e) =>
                          updateField("renovationScope", e.target.value)
                        }
                        className="peer visually-hidden"
                      />
                      <label
                        htmlFor={inputId}
                        className={`${chipBase} ${isSelected ? chipOn : chipOff}`}
                      >
                        {option.label}
                      </label>
                    </div>
                  );
                })}
              </div>
              {touched.renovationScope ? (
                <FieldError message={errors.renovationScope} />
              ) : null}
            </fieldset>

            <SelectBox
              id={`${baseId}-expectedBudget`}
              name="expectedBudget"
              label="Expected budget"
              value={values.expectedBudget}
              onChange={(v) => updateField("expectedBudget", v)}
              onBlur={() => handleBlur("expectedBudget")}
              error={touched.expectedBudget ? errors.expectedBudget : undefined}
            >
              <option value="">Select expected budget range</option>
              {EXPECTED_BUDGET_OPTIONS.map((budget) => (
                <option key={budget} value={budget}>
                  {budget}
                </option>
              ))}
            </SelectBox>

            {/* Project timeline */}
            <fieldset>
              <legend className={labelClass}>
                Project timeline
                <RequiredMark />
              </legend>
              <div className="grid grid-cols-2 gap-1.5">
                {PROJECT_TIMELINE_OPTIONS.map((timeline) => {
                  const inputId = `${baseId}-timeline-${timeline}`;
                  const isSelected = values.projectTimeline === timeline;
                  return (
                    <div key={timeline}>
                      <input
                        id={inputId}
                        type="radio"
                        name="projectTimeline"
                        value={timeline}
                        checked={isSelected}
                        onChange={(e) =>
                          updateField("projectTimeline", e.target.value)
                        }
                        className="peer visually-hidden"
                      />
                      <label
                        htmlFor={inputId}
                        className={`${chipBase} ${isSelected ? chipOn : chipOff}`}
                      >
                        {timeline}
                      </label>
                    </div>
                  );
                })}
              </div>
              {touched.projectTimeline ? (
                <FieldError message={errors.projectTimeline} />
              ) : null}
            </fieldset>
          </div>
        )}

        <div className="mt-4 space-y-2.5">
          {status.state === "error" ? (
            <div
              role="alert"
              className="rounded-xl border border-[#C0392B]/40 bg-[#FFF8F7] px-3 py-2 text-[11px] leading-snug text-[#C0392B]"
            >
              {status.message}
            </div>
          ) : null}

          {step === 1 ? (
            <button type="submit" disabled={isBusy} className={pillPrimary}>
              <span>Continue</span>
              <ArrowBadge />
            </button>
          ) : (
            <>
              <button type="submit" disabled={isBusy} className={pillPrimary}>
                <span>
                  {isBusy ? "Submitting request..." : HERO_COPY.ctaLabel}
                </span>
                <ArrowBadge />
              </button>
              <button
                type="button"
                disabled={isBusy}
                onClick={handleBackToStepOne}
                className={pillOutline}
              >
                <span aria-hidden="true">←</span>
                <span>Back</span>
              </button>
            </>
          )}

          <p className="pt-1 text-center text-[11.5px] text-[#77746D]">
            Prefer WhatsApp?{" "}
            <a
              href={COMPANY_INFO.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("hero_form_footer")}
              className="font-semibold text-[#20201E] underline decoration-[#B49A70] underline-offset-4 hover:text-[#B49A70]"
            >
              Chat directly with our Dubai team
            </a>
          </p>
        </div>
      </form>
    </div>
  );
}