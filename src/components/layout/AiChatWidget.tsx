"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { CAMPAIGN_CONFIG, COMPANY_INFO } from "@/data/campaignConfig";
import {
  captureCampaignAttribution,
  trackCTAClick,
  trackLeadSubmission,
  trackWhatsAppClick,
} from "@/lib/analytics";
import {
  CHAT_BASIC_FIELDS,
  normalizePhoneNumber,
  sanitizeText,
  validateLeadFields,
  type LeadFormErrors,
  type LeadFormValues,
  type VillaLead,
} from "@/lib/validation";

type ChatStep = "scope" | "contact" | "handoff";

type ChatMessage = {
  id: string;
  sender: "ai" | "user";
  text: string;
};

type ScopeOption = {
  label: string;
  mappedScope: "Full Villa" | "Partial Renovation";
};

const SCOPE_OPTIONS: ScopeOption[] = [
  { label: "Full Villa Renovation", mappedScope: "Full Villa" },
  { label: "Kitchen & Living", mappedScope: "Partial Renovation" },
  { label: "Bathrooms & Bedrooms", mappedScope: "Partial Renovation" },
  { label: "Interior Refresh", mappedScope: "Partial Renovation" },
];

const QUICK_COMMUNITIES = [
  "Dubai Hills Estate",
  "Arabian Ranches",
  "Palm Jumeirah",
  "Jumeirah Park",
];

const INITIAL_FORM: LeadFormValues = {
  fullName: "",
  email: "",
  phoneNumber: "",
  villaLocation: "",
  propertyType: "Villa",
  renovationScope: "Full Villa",
  expectedBudget: "To be discussed on WhatsApp",
  projectTimeline: "To be discussed",
  honeypot: "",
};

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome-1",
    sender: "ai",
    text: "Hi! I'm your Richman Villa Advisor. Tap what you're looking to renovate to connect straight on WhatsApp:",
  },
];

function inferMappedScope(input: string): "Full Villa" | "Partial Renovation" {
  const lower = input.toLowerCase();
  if (lower.includes("full") || lower.includes("entire") || lower.includes("whole")) {
    return "Full Villa";
  }
  return "Partial Renovation";
}

function buildWhatsAppHandoffUrl(values: LeadFormValues, scopeNote: string): string {
  const lines = [
    "Hello Richman Interiors, I would like to discuss my villa renovation:",
  ];
  if (values.fullName) lines.push(`• Name: ${sanitizeText(values.fullName)}`);
  if (values.phoneNumber) {
    lines.push(`• Phone: ${normalizePhoneNumber(values.phoneNumber)}`);
  }
  if (scopeNote) lines.push(`• Looking for: ${scopeNote}`);
  if (values.villaLocation) {
    lines.push(`• Community: ${sanitizeText(values.villaLocation)}`);
  }

  const message = encodeURIComponent(lines.join("\n"));
  return `${COMPANY_INFO.whatsappBaseUrl}?text=${message}`;
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

function ChatBubbleImage({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <Image
      src={`${BASE_PATH}/images/chat-widget-icon.png`}
      alt=""
      width={28}
      height={28}
      unoptimized
      className={`${className} object-contain`}
    />
  );
}

export function AiChatWidget({
  buttonClassName,
  stickyBarVisible = false,
}: {
  buttonClassName: string;
  stickyBarVisible?: boolean;
}) {
  const headingId = useId();
  const dialogId = useId();
  const nameInputId = useId();
  const phoneInputId = useId();
  const communityInputId = useId();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const replyTimerRef = useRef<number | null>(null);
  const msgCounterRef = useRef(0);

  const nextMsgId = (prefix: string) => {
    msgCounterRef.current += 1;
    return `${prefix}-${msgCounterRef.current}`;
  };

  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<ChatStep>("scope");
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [isTyping, setIsTyping] = useState(false);
  const [composerText, setComposerText] = useState("");
  const [scopeNote, setScopeNote] = useState("Full Villa Renovation");
  const [values, setValues] = useState<LeadFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSidePrompt, setShowSidePrompt] = useState(false);

  const hasNativePopover = () =>
    typeof HTMLElement !== "undefined" &&
    Object.hasOwn(HTMLElement.prototype, "popover");

  useEffect(() => {
    const el = scrollAreaRef.current;
    if (!el) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: reduced ? "auto" : "smooth",
    });
  }, [messages, isTyping, step, isOpen]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (isOpen) return;

    let timerId: number;
    const POP_VISIBLE_MS = 4000;
    const POP_GAP_MS = 10000;

    const showThenScheduleHide = () => {
      setShowSidePrompt(true);
      timerId = window.setTimeout(() => {
        setShowSidePrompt(false);
        timerId = window.setTimeout(showThenScheduleHide, POP_GAP_MS);
      }, POP_VISIBLE_MS);
    };

    timerId = window.setTimeout(showThenScheduleHide, 1500);
    return () => window.clearTimeout(timerId);
  }, [isOpen]);

  const openPanel = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (hasNativePopover() && typeof dialog.showPopover === "function") {
      if (!dialog.matches(":popover-open")) {
        dialog.showPopover();
      }
    } else if (!dialog.open) {
      dialog.show();
    }

    setShowSidePrompt(false);
    setIsOpen(true);
    trackCTAClick("Advisor Chat Open", "floating_widget");
  };

  const closePanel = (restoreFocus = true) => {
    const dialog = dialogRef.current;
    if (dialog) {
      if (hasNativePopover() && typeof dialog.hidePopover === "function") {
        if (dialog.matches(":popover-open")) {
          dialog.hidePopover();
        }
      } else if (dialog.open) {
        dialog.close();
      }
    }
    setIsOpen(false);
    if (restoreFocus) {
      launcherRef.current?.focus();
    }
  };

  const togglePanel = () => {
    if (isOpen) closePanel(true);
    else openPanel();
  };

  const handleSelectScope = (
    label: string,
    mappedScope: "Full Villa" | "Partial Renovation"
  ) => {
    setScopeNote(label);
    setValues((prev) => ({ ...prev, renovationScope: mappedScope }));
    setMessages((prev) => [
      ...prev,
      { id: nextMsgId("u"), sender: "user", text: label },
    ]);
    setIsTyping(true);

    if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
    const delay =
      typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 30
        : 180;

    replyTimerRef.current = window.setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: nextMsgId("a"),
          sender: "ai",
          text: "Got it! Share your name & phone below to connect directly with our team on WhatsApp:",
        },
      ]);
      setStep("contact");
    }, delay);
  };

  const handleComposerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = sanitizeText(composerText);
    if (!clean || isTyping) return;
    setComposerText("");
    handleSelectScope(clean, inferMappedScope(clean));
  };

  const handleReset = () => {
    if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
    setIsTyping(false);
    setStep("scope");
    setMessages(INITIAL_MESSAGES);
    setComposerText("");
    setScopeNote("Full Villa Renovation");
    setValues(INITIAL_FORM);
    setErrors({});
  };

  const whatsappUrl = buildWhatsAppHandoffUrl(values, scopeNote);

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateLeadFields(values, CHAT_BASIC_FIELDS);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    if (values.honeypot.trim().length > 0) {
      setStep("handoff");
      return;
    }

    setIsSubmitting(true);

    const payload: VillaLead & { _hp?: string } = {
      fullName: sanitizeText(values.fullName),
      email: "",
      phoneNumber: normalizePhoneNumber(values.phoneNumber),
      villaLocation: sanitizeText(values.villaLocation) || "Dubai Villa",
      propertyType: values.propertyType,
      renovationScope: values.renovationScope,
      expectedBudget: values.expectedBudget,
      projectTimeline: values.projectTimeline,
      source: "ai-chat-widget",
      submittedAt: new Date().toISOString(),
      attribution: captureCampaignAttribution(),
      _hp: values.honeypot,
    };

    const finalUrl = buildWhatsAppHandoffUrl(values, scopeNote);

    // Open WhatsApp synchronously in the user click gesture so popup blockers don't block it
    window.open(finalUrl, "_blank", "noopener,noreferrer");

    trackLeadSubmission(payload);
    trackWhatsAppClick("ai_chat_handoff");

    // Persist lead & notify admin in the background even if visitor switches tabs to WhatsApp
    void fetch(CAMPAIGN_CONFIG.leadEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    })
      .catch(() => {
        // Non-blocking: WhatsApp handoff stays active even on transient network errors
      })
      .finally(() => {
        setIsSubmitting(false);
      });

    setMessages((prev) => [
      ...prev,
      {
        id: nextMsgId("u"),
        sender: "user",
        text: `${payload.fullName} • ${payload.phoneNumber}${values.villaLocation ? ` (${sanitizeText(values.villaLocation)})` : ""
          }`,
      },
      {
        id: nextMsgId("a"),
        sender: "ai",
        text: "Perfect — opening WhatsApp now with your renovation brief ready. If it didn't open automatically, tap below:",
      },
    ]);
    setStep("handoff");
  };

  return (
    <>
      <div className="relative flex items-center">
        <button
          type="button"
          onClick={openPanel}
          aria-hidden={!showSidePrompt || isOpen}
          tabIndex={showSidePrompt && !isOpen ? 0 : -1}
          className={`absolute right-full mr-3 flex items-center whitespace-nowrap rounded-full border border-[#D9D2C5] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#20201E] shadow-[0_12px_28px_-8px_rgba(32,32,30,0.3)] transition-all duration-300 hover:border-[#B49A70] motion-reduce:transition-none ${
            showSidePrompt && !isOpen
              ? "pointer-events-auto visible translate-x-0 scale-100 opacity-100"
              : "pointer-events-none invisible translate-x-2 scale-95 opacity-0"
          }`}
        >
          <span>Chat with us</span>
          <span
            aria-hidden="true"
            className="absolute -right-1.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-r border-t border-[#D9D2C5] bg-[#FFFFFF]"
          />
        </button>

        <button
          ref={launcherRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls={dialogId}
          aria-label={
            isOpen
              ? "Close Villa Sales Advisor Chat"
              : "Chat with Richman Villa Advisor"
          }
          onClick={togglePanel}
          className={`${buttonClassName} relative`}
        >
          {isOpen ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.9}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <ChatBubbleImage className="h-7 w-7 sm:h-8 sm:w-8" />
          )}
        </button>
      </div>

      <dialog
        ref={dialogRef}
        id={dialogId}
        popover="manual"
        aria-labelledby={headingId}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            closePanel(true);
          }
        }}
        className={`ai-chat-dialog fixed inset-x-3 z-50 w-auto max-w-[calc(100vw-1.5rem)] sm:inset-x-auto sm:bottom-6 sm:right-24 sm:w-[370px] ${stickyBarVisible ? "bottom-36" : "bottom-20"
          }`}
      >
        <div className="flex max-h-[min(74dvh,540px)] flex-col overflow-hidden rounded-2xl border border-[#D9D2C5] bg-[#FFFFFF] text-[#20201E] shadow-[0_28px_70px_-16px_rgba(32,32,30,0.48)]">
          {/* Header */}
          <div className="flex items-center justify-between gap-3 bg-[#20201E] px-4 py-3.5 text-[#F7F5F0]">
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative flex h-8 w-8 shrink-0 items-center justify-center">
                <ChatBubbleImage className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <h2
                  id={headingId}
                  className="truncate text-sm font-semibold tracking-tight text-[#F7F5F0]"
                >
                  Chat with us
                </h2>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Restart advisor chat"
                title="Start over"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#F7F5F0]/75 transition-colors hover:bg-white/10 hover:text-[#F7F5F0]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => closePanel(true)}
                aria-label="Close advisor chat"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#F7F5F0]/75 transition-colors hover:bg-white/10 hover:text-[#F7F5F0]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.9}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div
            ref={scrollAreaRef}
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto bg-[#F7F5F0] p-4"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
              >
                <div
                  className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${msg.sender === "user"
                    ? "rounded-br-sm bg-[#20201E] text-[#F7F5F0]"
                    : "rounded-bl-sm border border-[#D9D2C5] bg-[#FFFFFF] text-[#20201E]"
                    }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div
                  aria-label="Advisor is typing"
                  className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-[#D9D2C5] bg-[#FFFFFF] px-3.5 py-3"
                >
                  <span className="ai-typing-dot h-1.5 w-1.5 rounded-full bg-[#B49A70]" />
                  <span
                    className="ai-typing-dot h-1.5 w-1.5 rounded-full bg-[#B49A70]"
                    style={{ animationDelay: "0.18s" }}
                  />
                  <span
                    className="ai-typing-dot h-1.5 w-1.5 rounded-full bg-[#B49A70]"
                    style={{ animationDelay: "0.36s" }}
                  />
                </div>
              </div>
            )}

            {/* Step 1: 1-tap scope choices */}
            {!isTyping && step === "scope" && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SCOPE_OPTIONS.map((option) => (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() =>
                      handleSelectScope(option.label, option.mappedScope)
                    }
                    className="rounded-full border border-[#D9D2C5] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#20201E] transition-colors hover:border-[#B49A70] hover:bg-[#B49A70] hover:text-[#20201E]"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}

            {/* Step 2: Basic Details -> Instant WhatsApp */}
            {!isTyping && step === "contact" && (
              <form
                onSubmit={handleLeadSubmit}
                noValidate
                className="space-y-2.5 rounded-2xl border border-[#D9D2C5] bg-[#FFFFFF] p-3.5"
              >
                <div>
                  <label
                    htmlFor={nameInputId}
                    className="mb-1 block text-[11px] font-medium text-[#20201E]"
                  >
                    Full name <span className="text-[#B49A70]">*</span>
                  </label>
                  <input
                    id={nameInputId}
                    name="chatFullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={values.fullName}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, fullName: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#D9D2C5] bg-[#F7F5F0] px-3 py-2 text-xs text-[#20201E] placeholder:text-[#77746D] focus:border-[#B49A70] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1 text-[11px] text-[#C0392B]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={phoneInputId}
                    className="mb-1 block text-[11px] font-medium text-[#20201E]"
                  >
                    WhatsApp / Phone <span className="text-[#B49A70]">*</span>
                  </label>
                  <input
                    id={phoneInputId}
                    name="chatPhoneNumber"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+971 56 247 3284"
                    value={values.phoneNumber}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        phoneNumber: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-[#D9D2C5] bg-[#F7F5F0] px-3 py-2 text-xs text-[#20201E] placeholder:text-[#77746D] focus:border-[#B49A70] focus:outline-none"
                  />
                  {errors.phoneNumber && (
                    <p role="alert" className="mt-1 text-[11px] text-[#C0392B]">
                      {errors.phoneNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={communityInputId}
                    className="mb-1 block text-[11px] font-medium text-[#20201E]"
                  >
                    Villa community <span className="text-[#77746D]">(optional)</span>
                  </label>
                  <input
                    id={communityInputId}
                    name="chatCommunity"
                    type="text"
                    placeholder="e.g. Dubai Hills Estate"
                    value={values.villaLocation}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        villaLocation: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-[#D9D2C5] bg-[#F7F5F0] px-3 py-2 text-xs text-[#20201E] placeholder:text-[#77746D] focus:border-[#B49A70] focus:outline-none"
                  />
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {QUICK_COMMUNITIES.map((community) => {
                      const active = values.villaLocation === community;
                      return (
                        <button
                          key={community}
                          type="button"
                          onClick={() =>
                            setValues((prev) => ({
                              ...prev,
                              villaLocation: community,
                            }))
                          }
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors ${active
                            ? "border-[#20201E] bg-[#20201E] text-[#F7F5F0]"
                            : "border-[#D9D2C5] bg-[#F7F5F0] text-[#77746D] hover:border-[#B49A70] hover:text-[#20201E]"
                            }`}
                        >
                          {community}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Honeypot */}
                <div aria-hidden="true" className="hidden">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.honeypot}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, honeypot: e.target.value }))
                    }
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#B49A70] px-4 py-2 text-xs font-semibold text-[#20201E] transition-colors hover:bg-[#20201E] hover:text-[#F7F5F0] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>Continue to WhatsApp</span>
                  <span aria-hidden="true">→</span>
                </button>
              </form>
            )}

            {/* Step 3: Confirmation & Direct WhatsApp Link */}
            {step === "handoff" && (
              <div className="space-y-2.5 rounded-2xl border border-[#B49A70]/60 bg-[#FFFFFF] p-3.5">
                <p className="text-xs leading-relaxed text-[#20201E]">
                  Ready to chat about <span className="font-semibold">{scopeNote}</span>
                  {values.villaLocation ? ` in ${values.villaLocation}` : ""}.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("ai_chat_handoff")}
                  className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#20201E] px-4 py-2 text-xs font-semibold text-[#F7F5F0] transition-colors hover:bg-[#B49A70] hover:text-[#20201E]"
                >
                  <span>Open WhatsApp Chat</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            )}
          </div>

          {/* Chat Composer / Instant WhatsApp Footer */}
          <div className="border-t border-[#D9D2C5] bg-[#FFFFFF] px-3.5 py-2.5">
            {step === "scope" && (
              <form
                onSubmit={handleComposerSubmit}
                className="mb-2 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={composerText}
                  onChange={(e) => setComposerText(e.target.value)}
                  placeholder="Or type what you want to renovate..."
                  className="min-w-0 flex-1 rounded-full border border-[#D9D2C5] bg-[#F7F5F0] px-3.5 py-2 text-xs text-[#20201E] placeholder:text-[#77746D] focus:border-[#B49A70] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!composerText.trim() || isTyping}
                  aria-label="Send message"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#20201E] text-[#F7F5F0] transition-colors hover:bg-[#B49A70] hover:text-[#20201E] disabled:opacity-40"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5"
                  >
                    <path d="M22 2L11 13" />
                    <path d="M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                </button>
              </form>
            )}

            <div className="flex items-center justify-between text-[11px] text-[#77746D]">
              <span>2-step WhatsApp connect</span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("ai_chat_skip")}
                className="font-semibold text-[#20201E] underline decoration-[#B49A70] underline-offset-4 hover:text-[#B49A70]"
              >
                Skip to WhatsApp →
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
