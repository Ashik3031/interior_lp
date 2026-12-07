module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[project]/src/components/layout/AiChatWidget.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AiChatWidget",
    ()=>AiChatWidget
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/campaignConfig.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/analytics.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/validation.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
const SCOPE_OPTIONS = [
    {
        label: "Full Villa Renovation",
        mappedScope: "Full Villa"
    },
    {
        label: "Kitchen & Living",
        mappedScope: "Partial Renovation"
    },
    {
        label: "Bathrooms & Bedrooms",
        mappedScope: "Partial Renovation"
    },
    {
        label: "Interior Refresh",
        mappedScope: "Partial Renovation"
    }
];
const QUICK_COMMUNITIES = [
    "Dubai Hills Estate",
    "Arabian Ranches",
    "Palm Jumeirah",
    "Jumeirah Park"
];
const INITIAL_FORM = {
    fullName: "",
    email: "",
    phoneNumber: "",
    villaLocation: "",
    propertyType: "Villa",
    renovationScope: "Full Villa",
    expectedBudget: "To be discussed on WhatsApp",
    projectTimeline: "To be discussed",
    honeypot: ""
};
const INITIAL_MESSAGES = [
    {
        id: "welcome-1",
        sender: "ai",
        text: "Hi! I'm your Richman Villa Advisor. Tap what you're looking to renovate to connect straight on WhatsApp:"
    }
];
function inferMappedScope(input) {
    const lower = input.toLowerCase();
    if (lower.includes("full") || lower.includes("entire") || lower.includes("whole")) {
        return "Full Villa";
    }
    return "Partial Renovation";
}
function buildWhatsAppHandoffUrl(values, scopeNote) {
    const lines = [
        "Hello Richman Interiors, I would like to discuss my villa renovation:"
    ];
    if (values.fullName) lines.push(`• Name: ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sanitizeText"])(values.fullName)}`);
    if (values.phoneNumber) {
        lines.push(`• Phone: ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["normalizePhoneNumber"])(values.phoneNumber)}`);
    }
    if (scopeNote) lines.push(`• Looking for: ${scopeNote}`);
    if (values.villaLocation) {
        lines.push(`• Community: ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sanitizeText"])(values.villaLocation)}`);
    }
    const message = encodeURIComponent(lines.join("\n"));
    return `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COMPANY_INFO"].whatsappBaseUrl}?text=${message}`;
}
function PersonIcon({ className = "h-5 w-5" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        "aria-hidden": "true",
        viewBox: "0 0 24 24",
        fill: "currentColor",
        className: className,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "7.5",
                r: "4"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4.5 20.5c0-3.87 3.36-6.75 7.5-6.75s7.5 2.88 7.5 6.75a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1Z"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                lineNumber: 102,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/AiChatWidget.tsx",
        lineNumber: 95,
        columnNumber: 5
    }, this);
}
function AiChatWidget({ buttonClassName }) {
    const headingId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useId"])();
    const dialogId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useId"])();
    const nameInputId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useId"])();
    const phoneInputId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useId"])();
    const communityInputId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useId"])();
    const dialogRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const launcherRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const scrollAreaRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const replyTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const msgCounterRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const nextMsgId = (prefix)=>{
        msgCounterRef.current += 1;
        return `${prefix}-${msgCounterRef.current}`;
    };
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [step, setStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("scope");
    const [messages, setMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(INITIAL_MESSAGES);
    const [isTyping, setIsTyping] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [composerText, setComposerText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [scopeNote, setScopeNote] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("Full Villa Renovation");
    const [values, setValues] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(INITIAL_FORM);
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [isSubmitting, setIsSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const hasNativePopover = ()=>typeof HTMLElement !== "undefined" && Object.hasOwn(HTMLElement.prototype, "popover");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = scrollAreaRef.current;
        if (!el) return;
        const reduced = ("TURBOPACK compile-time value", "undefined") !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollTo({
            top: el.scrollHeight,
            behavior: ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : "smooth"
        });
    }, [
        messages,
        isTyping,
        step,
        isOpen
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        return ()=>{
            if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
        };
    }, []);
    const openPanel = ()=>{
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (hasNativePopover() && typeof dialog.showPopover === "function") {
            if (!dialog.matches(":popover-open")) {
                dialog.showPopover();
            }
        } else if (!dialog.open) {
            dialog.show();
        }
        setIsOpen(true);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["trackCTAClick"])("Advisor Chat Open", "floating_widget");
    };
    const closePanel = (restoreFocus = true)=>{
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
    const togglePanel = ()=>{
        if (isOpen) closePanel(true);
        else openPanel();
    };
    const handleSelectScope = (label, mappedScope)=>{
        setScopeNote(label);
        setValues((prev)=>({
                ...prev,
                renovationScope: mappedScope
            }));
        setMessages((prev)=>[
                ...prev,
                {
                    id: nextMsgId("u"),
                    sender: "user",
                    text: label
                }
            ]);
        setIsTyping(true);
        if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
        const delay = ("TURBOPACK compile-time value", "undefined") !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "TURBOPACK unreachable" : 180;
        replyTimerRef.current = window.setTimeout(()=>{
            setIsTyping(false);
            setMessages((prev)=>[
                    ...prev,
                    {
                        id: nextMsgId("a"),
                        sender: "ai",
                        text: "Got it! Share your name & phone below to connect directly with our team on WhatsApp:"
                    }
                ]);
            setStep("contact");
        }, delay);
    };
    const handleComposerSubmit = (e)=>{
        e.preventDefault();
        const clean = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sanitizeText"])(composerText);
        if (!clean || isTyping) return;
        setComposerText("");
        handleSelectScope(clean, inferMappedScope(clean));
    };
    const handleReset = ()=>{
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
    const handleLeadSubmit = (e)=>{
        e.preventDefault();
        const validationErrors = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["validateLeadFields"])(values, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CHAT_BASIC_FIELDS"]);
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
        const payload = {
            fullName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sanitizeText"])(values.fullName),
            email: "",
            phoneNumber: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["normalizePhoneNumber"])(values.phoneNumber),
            villaLocation: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sanitizeText"])(values.villaLocation) || "Dubai Villa",
            propertyType: values.propertyType,
            renovationScope: values.renovationScope,
            expectedBudget: values.expectedBudget,
            projectTimeline: values.projectTimeline,
            source: "ai-chat-widget",
            submittedAt: new Date().toISOString(),
            attribution: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["captureCampaignAttribution"])(),
            _hp: values.honeypot
        };
        const finalUrl = buildWhatsAppHandoffUrl(values, scopeNote);
        // Open WhatsApp synchronously in the user click gesture so popup blockers don't block it
        window.open(finalUrl, "_blank", "noopener,noreferrer");
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["trackLeadSubmission"])(payload);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["trackWhatsAppClick"])("ai_chat_handoff");
        // Persist lead & notify admin in the background even if visitor switches tabs to WhatsApp
        void fetch(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CAMPAIGN_CONFIG"].leadEndpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload),
            keepalive: true
        }).catch(()=>{
        // Non-blocking: WhatsApp handoff stays active even on transient network errors
        }).finally(()=>{
            setIsSubmitting(false);
        });
        setMessages((prev)=>[
                ...prev,
                {
                    id: nextMsgId("u"),
                    sender: "user",
                    text: `${payload.fullName} • ${payload.phoneNumber}${values.villaLocation ? ` (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sanitizeText"])(values.villaLocation)})` : ""}`
                },
                {
                    id: nextMsgId("a"),
                    sender: "ai",
                    text: "Perfect — opening WhatsApp now with your renovation brief ready. If it didn't open automatically, tap below:"
                }
            ]);
        setStep("handoff");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                ref: launcherRef,
                type: "button",
                "aria-expanded": isOpen,
                "aria-controls": dialogId,
                "aria-label": isOpen ? "Close Villa Sales Advisor Chat" : "Chat with Richman Villa Advisor",
                onClick: togglePanel,
                className: `${buttonClassName} relative`,
                children: [
                    isOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        "aria-hidden": "true",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: 1.9,
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        className: "h-5 w-5",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M18 6L6 18M6 6l12 12"
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                            lineNumber: 346,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                        lineNumber: 336,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PersonIcon, {
                        className: "h-5 w-5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                        lineNumber: 349,
                        columnNumber: 11
                    }, this),
                    !isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        className: "absolute right-0.5 top-0.5 flex h-3 w-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75 motion-reduce:animate-none"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                lineNumber: 356,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "relative inline-flex h-3 w-3 animate-pulse rounded-full border-2 border-[#FFFFFF] bg-[#25D366] motion-reduce:animate-none"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                lineNumber: 357,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                        lineNumber: 352,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                lineNumber: 322,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
                ref: dialogRef,
                id: dialogId,
                popover: "manual",
                "aria-labelledby": headingId,
                onKeyDown: (e)=>{
                    if (e.key === "Escape") {
                        e.preventDefault();
                        closePanel(true);
                    }
                },
                className: "ai-chat-dialog fixed inset-x-3 bottom-24 z-50 w-auto max-w-[calc(100vw-1.5rem)] sm:inset-x-auto sm:bottom-6 sm:right-24 sm:w-[370px]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex max-h-[min(74dvh,540px)] flex-col overflow-hidden rounded-2xl border border-[#D9D2C5] bg-[#FFFFFF] text-[#20201E] shadow-[0_28px_70px_-16px_rgba(32,32,30,0.48)]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between gap-3 bg-[#20201E] px-4 py-3.5 text-[#F7F5F0]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex min-w-0 items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative flex h-8 w-8 shrink-0 items-center justify-center text-[#B49A70]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PersonIcon, {
                                                    className: "h-6 w-6"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                    lineNumber: 380,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    "aria-hidden": "true",
                                                    className: "absolute bottom-0 right-0 flex h-2.5 w-2.5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75 motion-reduce:animate-none"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                            lineNumber: 385,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "relative inline-flex h-2.5 w-2.5 animate-pulse rounded-full border-2 border-[#20201E] bg-[#25D366] motion-reduce:animate-none"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                            lineNumber: 386,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                    lineNumber: 381,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                            lineNumber: 379,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "min-w-0",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                id: headingId,
                                                className: "truncate text-sm font-semibold tracking-tight text-[#F7F5F0]",
                                                children: "Chat with us"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                lineNumber: 390,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                            lineNumber: 389,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                    lineNumber: 378,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex shrink-0 items-center gap-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: handleReset,
                                            "aria-label": "Restart advisor chat",
                                            title: "Start over",
                                            className: "flex h-8 w-8 items-center justify-center rounded-full text-[#F7F5F0]/75 transition-colors hover:bg-white/10 hover:text-[#F7F5F0]",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                "aria-hidden": "true",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: 1.75,
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                className: "h-4 w-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: "M3 12a9 9 0 1 0 3-6.7L3 8"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                        lineNumber: 417,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: "M3 3v5h5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                        lineNumber: 418,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                lineNumber: 407,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                            lineNumber: 400,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>closePanel(true),
                                            "aria-label": "Close advisor chat",
                                            className: "flex h-8 w-8 items-center justify-center rounded-full text-[#F7F5F0]/75 transition-colors hover:bg-white/10 hover:text-[#F7F5F0]",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                "aria-hidden": "true",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: 1.9,
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                className: "h-4 w-4",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: "M18 6L6 18M6 6l12 12"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                    lineNumber: 437,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                lineNumber: 427,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                            lineNumber: 421,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                    lineNumber: 399,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                            lineNumber: 377,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            ref: scrollAreaRef,
                            "aria-live": "polite",
                            className: "flex-1 space-y-3 overflow-y-auto bg-[#F7F5F0] p-4",
                            children: [
                                messages.map((msg)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${msg.sender === "user" ? "rounded-br-sm bg-[#20201E] text-[#F7F5F0]" : "rounded-bl-sm border border-[#D9D2C5] bg-[#FFFFFF] text-[#20201E]"}`,
                                            children: msg.text
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                            lineNumber: 455,
                                            columnNumber: 17
                                        }, this)
                                    }, msg.id, false, {
                                        fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                        lineNumber: 450,
                                        columnNumber: 15
                                    }, this)),
                                isTyping && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-start",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "aria-label": "Advisor is typing",
                                        className: "flex items-center gap-1 rounded-2xl rounded-bl-sm border border-[#D9D2C5] bg-[#FFFFFF] px-3.5 py-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "ai-typing-dot h-1.5 w-1.5 rounded-full bg-[#B49A70]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                lineNumber: 472,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "ai-typing-dot h-1.5 w-1.5 rounded-full bg-[#B49A70]",
                                                style: {
                                                    animationDelay: "0.18s"
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                lineNumber: 473,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "ai-typing-dot h-1.5 w-1.5 rounded-full bg-[#B49A70]",
                                                style: {
                                                    animationDelay: "0.36s"
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                lineNumber: 477,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                        lineNumber: 468,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                    lineNumber: 467,
                                    columnNumber: 15
                                }, this),
                                !isTyping && step === "scope" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap gap-2 pt-1",
                                    children: SCOPE_OPTIONS.map((option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>handleSelectScope(option.label, option.mappedScope),
                                            className: "rounded-full border border-[#D9D2C5] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#20201E] transition-colors hover:border-[#B49A70] hover:bg-[#B49A70] hover:text-[#20201E]",
                                            children: option.label
                                        }, option.label, false, {
                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                            lineNumber: 489,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                    lineNumber: 487,
                                    columnNumber: 15
                                }, this),
                                !isTyping && step === "contact" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                    onSubmit: handleLeadSubmit,
                                    noValidate: true,
                                    className: "space-y-2.5 rounded-2xl border border-[#D9D2C5] bg-[#FFFFFF] p-3.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    htmlFor: nameInputId,
                                                    className: "mb-1 block text-[11px] font-medium text-[#20201E]",
                                                    children: [
                                                        "Full name ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[#B49A70]",
                                                            children: "*"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                            lineNumber: 515,
                                                            columnNumber: 31
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                    lineNumber: 511,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    id: nameInputId,
                                                    name: "chatFullName",
                                                    type: "text",
                                                    autoComplete: "name",
                                                    placeholder: "Your full name",
                                                    value: values.fullName,
                                                    onChange: (e)=>setValues((prev)=>({
                                                                ...prev,
                                                                fullName: e.target.value
                                                            })),
                                                    className: "w-full rounded-xl border border-[#D9D2C5] bg-[#F7F5F0] px-3 py-2 text-xs text-[#20201E] placeholder:text-[#77746D] focus:border-[#B49A70] focus:outline-none"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                    lineNumber: 517,
                                                    columnNumber: 19
                                                }, this),
                                                errors.fullName && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    role: "alert",
                                                    className: "mt-1 text-[11px] text-[#C0392B]",
                                                    children: errors.fullName
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                    lineNumber: 530,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                            lineNumber: 510,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    htmlFor: phoneInputId,
                                                    className: "mb-1 block text-[11px] font-medium text-[#20201E]",
                                                    children: [
                                                        "WhatsApp / Phone ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[#B49A70]",
                                                            children: "*"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                            lineNumber: 541,
                                                            columnNumber: 38
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                    lineNumber: 537,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    id: phoneInputId,
                                                    name: "chatPhoneNumber",
                                                    type: "tel",
                                                    autoComplete: "tel",
                                                    placeholder: "+971 56 247 3284",
                                                    value: values.phoneNumber,
                                                    onChange: (e)=>setValues((prev)=>({
                                                                ...prev,
                                                                phoneNumber: e.target.value
                                                            })),
                                                    className: "w-full rounded-xl border border-[#D9D2C5] bg-[#F7F5F0] px-3 py-2 text-xs text-[#20201E] placeholder:text-[#77746D] focus:border-[#B49A70] focus:outline-none"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                    lineNumber: 543,
                                                    columnNumber: 19
                                                }, this),
                                                errors.phoneNumber && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    role: "alert",
                                                    className: "mt-1 text-[11px] text-[#C0392B]",
                                                    children: errors.phoneNumber
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                    lineNumber: 559,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                            lineNumber: 536,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    htmlFor: communityInputId,
                                                    className: "mb-1 block text-[11px] font-medium text-[#20201E]",
                                                    children: [
                                                        "Villa community ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[#77746D]",
                                                            children: "(optional)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                            lineNumber: 570,
                                                            columnNumber: 37
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                    lineNumber: 566,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    id: communityInputId,
                                                    name: "chatCommunity",
                                                    type: "text",
                                                    placeholder: "e.g. Dubai Hills Estate",
                                                    value: values.villaLocation,
                                                    onChange: (e)=>setValues((prev)=>({
                                                                ...prev,
                                                                villaLocation: e.target.value
                                                            })),
                                                    className: "w-full rounded-xl border border-[#D9D2C5] bg-[#F7F5F0] px-3 py-2 text-xs text-[#20201E] placeholder:text-[#77746D] focus:border-[#B49A70] focus:outline-none"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                    lineNumber: 572,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-1.5 flex flex-wrap gap-1.5",
                                                    children: QUICK_COMMUNITIES.map((community)=>{
                                                        const active = values.villaLocation === community;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            onClick: ()=>setValues((prev)=>({
                                                                        ...prev,
                                                                        villaLocation: community
                                                                    })),
                                                            className: `rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors ${active ? "border-[#20201E] bg-[#20201E] text-[#F7F5F0]" : "border-[#D9D2C5] bg-[#F7F5F0] text-[#77746D] hover:border-[#B49A70] hover:text-[#20201E]"}`,
                                                            children: community
                                                        }, community, false, {
                                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                            lineNumber: 590,
                                                            columnNumber: 25
                                                        }, this);
                                                    })
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                    lineNumber: 586,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                            lineNumber: 565,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            "aria-hidden": "true",
                                            className: "hidden",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                tabIndex: -1,
                                                autoComplete: "off",
                                                value: values.honeypot,
                                                onChange: (e)=>setValues((prev)=>({
                                                            ...prev,
                                                            honeypot: e.target.value
                                                        }))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                lineNumber: 613,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                            lineNumber: 612,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "submit",
                                            disabled: isSubmitting,
                                            className: "flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#B49A70] px-4 py-2 text-xs font-semibold text-[#20201E] transition-colors hover:bg-[#20201E] hover:text-[#F7F5F0] disabled:cursor-not-allowed disabled:opacity-60",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Continue to WhatsApp"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                    lineNumber: 629,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    "aria-hidden": "true",
                                                    children: "→"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                    lineNumber: 630,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                            lineNumber: 624,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                    lineNumber: 505,
                                    columnNumber: 15
                                }, this),
                                step === "handoff" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2.5 rounded-2xl border border-[#B49A70]/60 bg-[#FFFFFF] p-3.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs leading-relaxed text-[#20201E]",
                                            children: [
                                                "Ready to chat about ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-semibold",
                                                    children: scopeNote
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                    lineNumber: 639,
                                                    columnNumber: 39
                                                }, this),
                                                values.villaLocation ? ` in ${values.villaLocation}` : "",
                                                "."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                            lineNumber: 638,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: whatsappUrl,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["trackWhatsAppClick"])("ai_chat_handoff"),
                                            className: "flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#20201E] px-4 py-2 text-xs font-semibold text-[#F7F5F0] transition-colors hover:bg-[#B49A70] hover:text-[#20201E]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Open WhatsApp Chat"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                    lineNumber: 649,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    "aria-hidden": "true",
                                                    children: "→"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                    lineNumber: 650,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                            lineNumber: 642,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                    lineNumber: 637,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                            lineNumber: 444,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "border-t border-[#D9D2C5] bg-[#FFFFFF] px-3.5 py-2.5",
                            children: [
                                step === "scope" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                    onSubmit: handleComposerSubmit,
                                    className: "mb-2 flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            value: composerText,
                                            onChange: (e)=>setComposerText(e.target.value),
                                            placeholder: "Or type what you want to renovate...",
                                            className: "min-w-0 flex-1 rounded-full border border-[#D9D2C5] bg-[#F7F5F0] px-3.5 py-2 text-xs text-[#20201E] placeholder:text-[#77746D] focus:border-[#B49A70] focus:outline-none"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                            lineNumber: 663,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "submit",
                                            disabled: !composerText.trim() || isTyping,
                                            "aria-label": "Send message",
                                            className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#20201E] text-[#F7F5F0] transition-colors hover:bg-[#B49A70] hover:text-[#20201E] disabled:opacity-40",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                "aria-hidden": "true",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: 2,
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                className: "h-3.5 w-3.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: "M22 2L11 13"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                        lineNumber: 686,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: "M22 2l-7 20-4-9-9-4 20-7z"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                        lineNumber: 687,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                                lineNumber: 676,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                            lineNumber: 670,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                    lineNumber: 659,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between text-[11px] text-[#77746D]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "2-step WhatsApp connect"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                            lineNumber: 694,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: whatsappUrl,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["trackWhatsAppClick"])("ai_chat_skip"),
                                            className: "font-semibold text-[#20201E] underline decoration-[#B49A70] underline-offset-4 hover:text-[#B49A70]",
                                            children: "Skip to WhatsApp →"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                            lineNumber: 695,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                                    lineNumber: 693,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                            lineNumber: 657,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                    lineNumber: 375,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/AiChatWidget.tsx",
                lineNumber: 362,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/AiChatWidget.tsx",
        lineNumber: 321,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/layout/FloatingWhatsApp.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FloatingWhatsApp",
    ()=>FloatingWhatsApp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/campaignConfig.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/analytics.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$AiChatWidget$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/AiChatWidget.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const whiteButtonClass = "flex h-11 w-11 items-center justify-center rounded-full border border-[#D9D2C5] bg-[#FFFFFF] text-[#20201E] shadow-[0_14px_32px_-8px_rgba(32,32,30,0.28)] transition-all duration-200 hover:scale-105 hover:border-[#B49A70] hover:bg-[#F7F5F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B49A70] sm:h-13 sm:w-13";
const whatsappButtonClass = "flex h-11 w-11 items-center justify-center rounded-full border border-[#25D366] bg-[#25D366] text-[#FFFFFF] shadow-[0_14px_32px_-8px_rgba(37,211,102,0.45)] transition-all duration-200 hover:scale-105 hover:border-[#1EBE5D] hover:bg-[#1EBE5D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:h-13 sm:w-13";
function FloatingWhatsApp() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed bottom-24 right-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:gap-3 lg:bottom-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COMPANY_INFO"].phoneHref,
                "aria-label": "Call Richman Interiors",
                onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["trackCTAClick"])("Call", "floating_widget"),
                className: whiteButtonClass,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    "aria-hidden": "true",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: 1.75,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    className: "h-5 w-5",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/FloatingWhatsApp.tsx",
                        lineNumber: 32,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/FloatingWhatsApp.tsx",
                    lineNumber: 22,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/FloatingWhatsApp.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COMPANY_INFO"].whatsappBaseUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": "Chat with Richman Interiors on WhatsApp",
                onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["trackWhatsAppClick"])("floating_button"),
                className: whatsappButtonClass,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    "aria-hidden": "true",
                    viewBox: "0 0 24 24",
                    fill: "currentColor",
                    className: "h-5 w-5",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.8 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38Z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/FloatingWhatsApp.tsx",
                        lineNumber: 50,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/FloatingWhatsApp.tsx",
                    lineNumber: 44,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/FloatingWhatsApp.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$AiChatWidget$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AiChatWidget"], {
                buttonClassName: whiteButtonClass
            }, void 0, false, {
                fileName: "[project]/src/components/layout/FloatingWhatsApp.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/FloatingWhatsApp.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/data/campaignConfig.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CAMPAIGN_CONFIG",
    ()=>CAMPAIGN_CONFIG,
    "COMPANY_INFO",
    ()=>COMPANY_INFO,
    "FINAL_CTA_COPY",
    ()=>FINAL_CTA_COPY,
    "HERO_COPY",
    ()=>HERO_COPY,
    "INTRODUCTION_COPY",
    ()=>INTRODUCTION_COPY,
    "WHY_RICHMAN_COPY",
    ()=>WHY_RICHMAN_COPY
]);
const COMPANY_INFO = {
    name: "Richman Interiors",
    legalDisplayName: "RichMan Interiors",
    website: "https://richmaninterior.ae",
    email: "info@richmaninterior.ae",
    phoneDisplay: "+971 56 247 3284",
    phoneHref: "tel:+971562473284",
    whatsappNumber: "971562473284",
    whatsappBaseUrl: "https://wa.me/971562473284",
    address: "The Tower Plaza Hotel - Office 2004 & 2003A, Sheikh Zayed Rd - Trade Center First, Dubai, United Arab Emirates",
    city: "Dubai",
    country: "AE",
    socials: {
        instagram: "https://www.instagram.com/richmaninteriorsuae/",
        facebook: "https://www.facebook.com/richmaninterior/",
        youtube: "https://www.youtube.com/@RichmanInterior"
    }
};
/**
 * Configurable campaign settings and bracketed/verification-dependent values from PQ.pdf
 * and Landing Pages - Interiors (1).pdf. Confirm each flagged item with the client before ad launch.
 */ const BASE_PATH = ("TURBOPACK compile-time value", "/landingpage") || "";
const CAMPAIGN_CONFIG = {
    leadEndpoint: process.env.NEXT_PUBLIC_LEAD_API_URL || `${BASE_PATH}/api/leads`,
    // Verified on richmaninterior.ae; confirm campaign-specific usage before launch
    showTrustPoints: true,
    // PQ.pdf Q2: [10–16] weeks, [2–4] weeks, [3–5] weeks, [2–3] weeks
    timelineFullVillaOnSite: "10–16 weeks",
    timelineDesignAndApprovals: "2–4 weeks",
    timelineKitchen: "3–5 weeks",
    timelineBathroom: "2–3 weeks",
    // PQ.pdf Q8: [1]-year workmanship warranty and [waterproofing, for up to X years]
    workmanshipWarrantyYears: 1,
    waterproofingWarrantyPhrase: "extended warranties on waterproofing",
    // PQ.pdf Q7: optional design fee credit clause (set string if applicable, null to omit)
    designFeeCreditClause: null,
    // Pre-launch confirmation checklist for auditability
    preLaunchChecklist: [
        {
            id: "trust-points",
            label: "Hero trust points",
            status: "pending_client_confirmation",
            note: "Confirm the four campaign trust points in the hero section before launch."
        },
        {
            id: "pricing-guide",
            label: "Public pricing guide ranges",
            status: "pending_client_confirmation",
            note: "Confirm AED 150,000 / AED 300,000 – 600,000 / AED 600,000+ figures are approved for paid advertising."
        },
        {
            id: "noc-approvals",
            label: "Developer NOC & authority permits",
            status: "pending_client_confirmation",
            note: "Confirm approval types handled in-house vs. through external consultants."
        },
        {
            id: "payment-cheque",
            label: "40/30/20/10 payment terms & security cheque",
            status: "pending_client_confirmation",
            note: "Verify milestone percentages and advance-payment security cheque policy."
        },
        {
            id: "warranty-terms",
            label: "Workmanship & waterproofing warranty durations",
            status: "pending_client_confirmation",
            note: "Confirm 1-year workmanship warranty and extended waterproofing warranty years."
        }
    ]
};
const HERO_COPY = {
    eyebrow: "LUXURY VILLA RENOVATION IN DUBAI",
    heading: "Your Existing Villa. A Completely New Experience.",
    paragraphs: [
        "Transform your existing villa into a masterpiece of luxury, comfort and timeless design.",
        "Richman Interiors brings together bespoke interior design, premium materials and complete renovation solutions to reimagine your home from floor to ceiling."
    ],
    trustPoints: [
        "Complete Villa Renovation",
        "Bespoke Luxury Interior Design",
        "Dedicated Project Management",
        "Design-to-Handover Service"
    ],
    formHeading: "LET'S PLAN YOUR VILLA TRANSFORMATION.",
    formDescription: "Share a few details to help our team understand your property and renovation requirements.",
    ctaLabel: "BOOK YOUR VILLA CONSULTATION"
};
const INTRODUCTION_COPY = {
    heading: "YOUR HOME SHOULD REFLECT THE LIFE YOU WANT TO LIVE.",
    paragraphs: [
        "Your villa is more than a property. It is where your family creates memories, where you welcome guests and where you enjoy life's finest moments.",
        "But sometimes, the space you live in no longer reflects the lifestyle you desire."
    ],
    painPoints: [
        "A living room that needs a more luxurious feel.",
        "An outdated kitchen that deserves a complete transformation.",
        "Bedrooms that lack comfort and character.",
        "Bathrooms that don't feel like a private retreat.",
        "Spaces that no longer match your family's needs."
    ],
    closing: "It's time to see what your villa could become.",
    ctaLabel: "EXPLORE YOUR VILLA TRANSFORMATION"
};
const WHY_RICHMAN_COPY = {
    eyebrow: "WHY RICHMAN INTERIORS",
    heading: "ONE INTEGRATED TEAM FROM CONCEPT TO HANDOVER.",
    description: "Richman Interiors brings together bespoke interior design, premium materials and complete renovation solutions under one dedicated project structure.",
    pillars: [
        {
            title: "Bespoke Interior Design",
            description: "Tailored residential concepts and layouts designed around your family's lifestyle and villa proportions."
        },
        {
            title: "Premium Materials",
            description: "Curated natural stones, timber finishes, sanitaryware and architectural hardware chosen for lasting quality."
        },
        {
            title: "Complete Renovation Solutions",
            description: "Coordinated floor-to-ceiling renovation covering living areas, kitchens, bedrooms, bathrooms, joinery and finishing."
        },
        {
            title: "Design-to-Handover Service",
            description: "A continuous path from initial villa assessment and 3D visualisations through site execution and final handover."
        },
        {
            title: "Dedicated Project Management",
            description: "Structured scheduling and stage-by-stage updates from your project manager throughout execution."
        },
        {
            title: "Detailed, Itemised Proposals",
            description: "Following a free site visit, receive a fixed, itemised proposal based on approved designs and specifications."
        },
        {
            title: "3D Design Visualisation Before Construction",
            description: "Review proposed layouts, material selections and 3D visualisations of your key spaces before construction begins."
        }
    ]
};
const FINAL_CTA_COPY = {
    heading: "YOUR DREAM VILLA IS CLOSER THAN YOU THINK.",
    paragraphs: [
        "Let's turn your existing 4-bedroom villa into a home that reflects your taste, lifestyle and aspirations.",
        "Book your private consultation with Richman Interiors today."
    ],
    ctaLabel: "START MY VILLA TRANSFORMATION"
};
}),
"[project]/src/lib/analytics.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "captureCampaignAttribution",
    ()=>captureCampaignAttribution,
    "trackCTAClick",
    ()=>trackCTAClick,
    "trackLeadSubmission",
    ()=>trackLeadSubmission,
    "trackWhatsAppClick",
    ()=>trackWhatsAppClick
]);
const UTM_STORAGE_KEY = "richman_villa_utm_attribution";
function captureCampaignAttribution() {
    if ("TURBOPACK compile-time truthy", 1) {
        return {};
    }
    //TURBOPACK unreachable
    ;
    const params = undefined;
    const fromUrl = undefined;
    const utmKeys = undefined;
    let hasNewParams;
    const key = undefined;
}
function trackCTAClick(ctaName, location) {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
}
function trackWhatsAppClick(location) {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
}
function trackLeadSubmission(lead) {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
    const eventPayload = undefined;
    // Google Ads conversion event when configured
    const googleAdsConversionId = undefined;
    const googleAdsConversionLabel = undefined;
}
}),
"[project]/src/lib/validation.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CHAT_BASIC_FIELDS",
    ()=>CHAT_BASIC_FIELDS,
    "STEP_ONE_FIELDS",
    ()=>STEP_ONE_FIELDS,
    "STEP_TWO_FIELDS",
    ()=>STEP_TWO_FIELDS,
    "normalizePhoneNumber",
    ()=>normalizePhoneNumber,
    "sanitizeText",
    ()=>sanitizeText,
    "validateEmail",
    ()=>validateEmail,
    "validateLeadField",
    ()=>validateLeadField,
    "validateLeadFields",
    ()=>validateLeadFields,
    "validateLeadForm",
    ()=>validateLeadForm,
    "validatePhoneNumber",
    ()=>validatePhoneNumber
]);
const STEP_ONE_FIELDS = [
    "fullName",
    "email",
    "phoneNumber",
    "villaLocation"
];
const STEP_TWO_FIELDS = [
    "propertyType",
    "renovationScope",
    "expectedBudget",
    "projectTimeline"
];
const CHAT_BASIC_FIELDS = [
    "fullName",
    "phoneNumber"
];
function normalizePhoneNumber(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return "";
    let cleaned = trimmed.replace(/[\s().\-\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]+/g, "");
    if (cleaned.startsWith("00")) {
        cleaned = `+${cleaned.slice(2)}`;
    }
    // Normalize UAE numbers written with trunk 0 after country code (e.g. +971 052...)
    const uaeWithTrunk = cleaned.match(/^\+?9710([2-9]\d{7,8})$/);
    if (uaeWithTrunk) {
        return `+971${uaeWithTrunk[1]}`;
    }
    // Normalize UAE numbers written as 97152... without leading +
    const uaeNoPlus = cleaned.match(/^971([2-9]\d{7,8})$/);
    if (uaeNoPlus) {
        return `+971${uaeNoPlus[1]}`;
    }
    // Normalize UAE local mobile/landline starting with 05 or 04
    if (/^0[2-9]\d{7,8}$/.test(cleaned)) {
        return `+971${cleaned.slice(1)}`;
    }
    return cleaned;
}
function validatePhoneNumber(raw) {
    const trimmed = raw.trim();
    if (!trimmed) {
        return "Please enter your UAE or international phone number.";
    }
    const normalized = normalizePhoneNumber(trimmed);
    if (normalized.startsWith("+971")) {
        const digitsAfterCode = normalized.slice(4);
        if (!/^\d{8,9}$/.test(digitsAfterCode)) {
            return "Please enter a valid UAE number (e.g. +971 52 123 4567).";
        }
        return null;
    }
    // International phone validation: 7 to 15 digits with optional leading +
    if (!/^\+?\d{7,15}$/.test(normalized)) {
        return "Please enter a valid UAE or international phone number with country code.";
    }
    return null;
}
function validateEmail(raw) {
    const trimmed = raw.trim();
    if (!trimmed) {
        return "Please enter your email address.";
    }
    if (trimmed.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        return "Please enter a valid email address.";
    }
    return null;
}
function validateLeadField(field, value) {
    const trimmed = value.trim();
    switch(field){
        case "fullName":
            {
                if (!trimmed) return "Please enter your full name.";
                if (trimmed.length < 2) return "Full name must be at least 2 characters.";
                if (trimmed.length > 100) return "Full name must be under 100 characters.";
                return undefined;
            }
        case "email":
            {
                return validateEmail(trimmed) ?? undefined;
            }
        case "phoneNumber":
            {
                return validatePhoneNumber(trimmed) ?? undefined;
            }
        case "villaLocation":
            {
                if (!trimmed) return "Please select your Dubai villa community.";
                return undefined;
            }
        case "propertyType":
            {
                if (!trimmed) return "Please select your villa bedroom count.";
                return undefined;
            }
        case "renovationScope":
            {
                if (!trimmed) return "Please select your renovation scope.";
                return undefined;
            }
        case "expectedBudget":
            {
                if (!trimmed) return "Please select an expected budget range.";
                return undefined;
            }
        case "projectTimeline":
            {
                if (!trimmed) return "Please select your preferred project timeline.";
                return undefined;
            }
    }
}
function validateLeadFields(values, fields) {
    const errors = {};
    for (const field of fields){
        const error = validateLeadField(field, values[field]);
        if (error) {
            errors[field] = error;
        }
    }
    return errors;
}
function validateLeadForm(values) {
    return validateLeadFields(values, [
        ...STEP_ONE_FIELDS,
        ...STEP_TWO_FIELDS
    ]);
}
function sanitizeText(value) {
    return value.replace(/[<>]/g, "").trim();
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0fpigcoi95ls9._.js.map