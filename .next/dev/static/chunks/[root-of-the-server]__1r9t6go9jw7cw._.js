(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[next]/internal/font/google/instrument_sans_4b98dc.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_sans_4b98dc$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[next]/internal/font/google/instrument_sans_4b98dc.module.css [app-client] (css module)");
;
const fontData = {
    className: __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_sans_4b98dc$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].className,
    style: {
        fontFamily: "'Instrument Sans', 'Instrument Sans Fallback'",
        fontStyle: "normal"
    }
};
if (__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_sans_4b98dc$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].variable != null) {
    fontData.variable = __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_sans_4b98dc$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].variable;
}
const __TURBOPACK__default__export__ = fontData;
}),
"[next]/internal/font/google/instrument_sans_4b98dc.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "className": "instrument_sans_4b98dc-module__niZ7Ea__className",
});
}),
"[next]/internal/font/google/instrument_sans_c211f59.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_sans_c211f59$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[next]/internal/font/google/instrument_sans_c211f59.module.css [app-client] (css module)");
;
const fontData = {
    className: __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_sans_c211f59$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].className,
    style: {
        fontFamily: "'Instrument Sans', 'Instrument Sans Fallback'",
        fontStyle: "normal"
    }
};
if (__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_sans_c211f59$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].variable != null) {
    fontData.variable = __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_sans_c211f59$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].variable;
}
const __TURBOPACK__default__export__ = fontData;
}),
"[next]/internal/font/google/instrument_sans_c211f59.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "className": "instrument_sans_c211f59-module__J2S1cW__className",
});
}),
"[project]/src/components/forms/FormField.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FormField",
    ()=>FormField
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function FormField({ id, label, error, hint, required, className = "", ...inputProps }) {
    const hintId = hint ? `${id}-hint` : undefined;
    const errorId = error ? `${id}-error` : undefined;
    const describedBy = [
        hintId,
        errorId
    ].filter(Boolean).join(" ") || undefined;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-1",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                htmlFor: id,
                className: "text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#292824]",
                children: [
                    label,
                    required ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        className: "ml-1 text-[#99793D]",
                        children: "*"
                    }, void 0, false, {
                        fileName: "[project]/src/components/forms/FormField.tsx",
                        lineNumber: 31,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/forms/FormField.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            hint ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                id: hintId,
                className: "text-[10.5px] leading-tight text-[#6B6760]",
                children: hint
            }, void 0, false, {
                fileName: "[project]/src/components/forms/FormField.tsx",
                lineNumber: 38,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                id: id,
                required: required,
                "aria-invalid": error ? "true" : undefined,
                "aria-describedby": describedBy,
                className: `min-h-[44px] lg:min-h-[40px] w-full rounded-[3px] border bg-white/90 px-3 py-1.5 text-sm text-[#292824] placeholder:text-[#7A756D] transition-colors duration-150 focus-visible:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#B99754] ${error ? "border-[#9B2C2C] bg-[#FFF8F8]" : "border-[#E0D9CE] hover:border-[#B99754]"} ${className}`,
                ...inputProps
            }, void 0, false, {
                fileName: "[project]/src/components/forms/FormField.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                id: errorId,
                role: "alert",
                className: "text-[11px] font-medium leading-tight text-[#9B2C2C]",
                children: error
            }, void 0, false, {
                fileName: "[project]/src/components/forms/FormField.tsx",
                lineNumber: 56,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/forms/FormField.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
_c = FormField;
var _c;
__turbopack_context__.k.register(_c, "FormField");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/forms/LeadForm.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LeadForm",
    ()=>LeadForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/campaignConfig.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$communities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/communities.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/analytics.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/validation.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$forms$2f$FormField$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/forms/FormField.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$forms$2f$PhoneInput$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/forms/PhoneInput.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$forms$2f$SelectField$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/forms/SelectField.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Button.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
const INITIAL_VALUES = {
    fullName: "",
    phoneNumber: "",
    villaLocation: "",
    propertyType: "4BR",
    renovationScope: "Full Villa",
    expectedBudget: "",
    projectTimeline: "1–3 months",
    honeypot: ""
};
function LeadForm() {
    _s();
    const formHeadingId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const baseId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const formRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const stepTwoFocusRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const stepOneFocusRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const loadedAtRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const leadIdRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pendingSavePromiseRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [step, setStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [leadId, setLeadId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [values, setValues] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(INITIAL_VALUES);
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [touched, setTouched] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        state: "idle"
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LeadForm.useEffect": ()=>{
            loadedAtRef.current = Date.now();
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["captureCampaignAttribution"])();
            const handleCommunityPick = {
                "LeadForm.useEffect.handleCommunityPick": (event)=>{
                    const customEvent = event;
                    const community = customEvent.detail?.community;
                    if (!community) return;
                    setValues({
                        "LeadForm.useEffect.handleCommunityPick": (prev)=>({
                                ...prev,
                                villaLocation: community
                            })
                    }["LeadForm.useEffect.handleCommunityPick"]);
                    setErrors({
                        "LeadForm.useEffect.handleCommunityPick": (prev)=>({
                                ...prev,
                                villaLocation: undefined
                            })
                    }["LeadForm.useEffect.handleCommunityPick"]);
                    setTouched({
                        "LeadForm.useEffect.handleCommunityPick": (prev)=>({
                                ...prev,
                                villaLocation: true
                            })
                    }["LeadForm.useEffect.handleCommunityPick"]);
                    setStep(1);
                }
            }["LeadForm.useEffect.handleCommunityPick"];
            window.addEventListener("richman:select-community", handleCommunityPick);
            return ({
                "LeadForm.useEffect": ()=>{
                    window.removeEventListener("richman:select-community", handleCommunityPick);
                }
            })["LeadForm.useEffect"];
        }
    }["LeadForm.useEffect"], []);
    const updateField = (field, value)=>{
        setValues((prev)=>({
                ...prev,
                [field]: value
            }));
        if (errors[field]) {
            const nextError = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["validateLeadField"])(field, value);
            setErrors((prev)=>({
                    ...prev,
                    [field]: nextError
                }));
        }
    };
    const handleBlur = (field)=>{
        setTouched((prev)=>({
                ...prev,
                [field]: true
            }));
        const fieldError = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["validateLeadField"])(field, values[field]);
        setErrors((prev)=>({
                ...prev,
                [field]: fieldError
            }));
    };
    const focusFirstInvalid = (nextErrors, fields)=>{
        const firstKey = fields.find((key)=>Boolean(nextErrors[key]));
        if (!firstKey || !formRef.current) return;
        const target = formRef.current.querySelector(`[name="${firstKey}"]`);
        target?.focus();
    };
    const buildSanitizedPayload = (targetStatus, resolvedLeadId)=>{
        const attribution = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["captureCampaignAttribution"])();
        const effectiveLeadId = resolvedLeadId !== undefined ? resolvedLeadId : leadIdRef.current ?? leadId;
        return {
            leadId: effectiveLeadId ?? undefined,
            status: targetStatus,
            fullName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeText"])(values.fullName),
            phoneNumber: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizePhoneNumber"])(values.phoneNumber),
            villaLocation: values.villaLocation,
            propertyType: targetStatus === "submitted" ? values.propertyType : "",
            renovationScope: targetStatus === "submitted" ? values.renovationScope : "",
            expectedBudget: targetStatus === "submitted" ? values.expectedBudget : "",
            projectTimeline: targetStatus === "submitted" ? values.projectTimeline : "",
            source: attribution.utm_source || "dubai-villa-landing-page",
            submittedAt: new Date().toISOString(),
            attribution
        };
    };
    const handleContinueStepOne = ()=>{
        if (status.state === "submitting") {
            return;
        }
        const sanitizedValues = {
            ...values,
            fullName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeText"])(values.fullName)
        };
        const stepOneErrors = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["validateLeadFields"])(sanitizedValues, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STEP_ONE_FIELDS"]);
        if (Object.keys(stepOneErrors).length > 0) {
            setErrors((prev)=>({
                    ...prev,
                    ...stepOneErrors
                }));
            setTouched((prev)=>({
                    ...prev,
                    fullName: true,
                    phoneNumber: true,
                    villaLocation: true
                }));
            focusFirstInvalid(stepOneErrors, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STEP_ONE_FIELDS"]);
            return;
        }
        // Advance to Step 2 immediately so network latency or offline previews never block Continue
        setStatus({
            state: "idle"
        });
        setStep(2);
        window.requestAnimationFrame(()=>{
            stepTwoFocusRef.current?.focus({
                preventScroll: true
            });
        });
        const currentLeadId = leadIdRef.current ?? leadId;
        const pendingPayload = buildSanitizedPayload("pending", currentLeadId);
        const savePromise = fetch(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CAMPAIGN_CONFIG"].leadEndpoint, {
            method: currentLeadId ? "PATCH" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ...pendingPayload,
                _hp: values.honeypot
            })
        }).then(async (response)=>{
            if (!response.ok) return null;
            const result = await response.json().catch(()=>({}));
            if (result.leadId) {
                leadIdRef.current = result.leadId;
                setLeadId(result.leadId);
                return result.leadId;
            }
            return currentLeadId;
        }).catch(()=>null);
        pendingSavePromiseRef.current = savePromise;
    };
    const handleBackToStepOne = ()=>{
        setStatus({
            state: "idle"
        });
        setStep(1);
        window.requestAnimationFrame(()=>{
            stepOneFocusRef.current?.focus({
                preventScroll: true
            });
        });
    };
    const handleSubmitStepTwo = async ()=>{
        if (status.state === "submitting") {
            return;
        }
        // Basic anti-spam: silent abort for filled honeypot or inhuman instant submit (< 800ms)
        if (values.honeypot.trim().length > 0) {
            return;
        }
        if (Date.now() - loadedAtRef.current < 800) {
            setStatus({
                state: "error",
                message: "Please review your details and submit again."
            });
            return;
        }
        const stepTwoErrors = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["validateLeadFields"])(values, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STEP_TWO_FIELDS"]);
        if (Object.keys(stepTwoErrors).length > 0) {
            setErrors((prev)=>({
                    ...prev,
                    ...stepTwoErrors
                }));
            setTouched((prev)=>({
                    ...prev,
                    propertyType: true,
                    renovationScope: true,
                    expectedBudget: true,
                    projectTimeline: true
                }));
            focusFirstInvalid(stepTwoErrors, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STEP_TWO_FIELDS"]);
            return;
        }
        setStatus({
            state: "submitting"
        });
        let resolvedLeadId = leadIdRef.current ?? leadId;
        if (!resolvedLeadId && pendingSavePromiseRef.current) {
            resolvedLeadId = await pendingSavePromiseRef.current;
        }
        const finalPayload = buildSanitizedPayload("submitted", resolvedLeadId);
        try {
            const response = await fetch(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CAMPAIGN_CONFIG"].leadEndpoint, {
                method: resolvedLeadId ? "PATCH" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ...finalPayload,
                    _hp: values.honeypot
                })
            });
            if (!response.ok) {
                const body = await response.json().catch(()=>null);
                throw new Error(body?.error || "We could not submit your enquiry right now.");
            }
            const result = await response.json().catch(()=>({}));
            const completedLead = {
                ...finalPayload,
                leadId: result.leadId ?? finalPayload.leadId
            };
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trackLeadSubmission"])(completedLead);
            setStatus({
                state: "success",
                lead: completedLead,
                persistedToCrm: Boolean(result.persistedToCrm)
            });
        } catch (error) {
            const message = error instanceof Error ? error.message : "An unexpected error occurred while submitting your enquiry.";
            setStatus({
                state: "error",
                message: `${message} Please try again or reach us directly on WhatsApp (${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMPANY_INFO"].phoneDisplay}).`
            });
        }
    };
    const handleFormSubmit = async (e)=>{
        e.preventDefault();
        if (step === 1) {
            handleContinueStepOne();
        } else {
            await handleSubmitStepTwo();
        }
    };
    if (status.state === "success") {
        const whatsappPrefill = encodeURIComponent(`Hello Richman Interiors, I just submitted a villa consultation request (${status.lead.propertyType}, ${status.lead.villaLocation}, ${status.lead.renovationScope}).`);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            role: "status",
            "aria-live": "polite",
            className: "rounded-[6px] border border-white/60 bg-[#F8F6F1]/95 p-6 text-[#292824] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.4)] backdrop-blur-md sm:p-7",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    "aria-hidden": "true",
                    className: "mb-4 block h-[2px] w-14 bg-[#B99754]"
                }, void 0, false, {
                    fileName: "[project]/src/components/forms/LeadForm.tsx",
                    lineNumber: 326,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-[11px] font-semibold uppercase tracking-[0.24em] text-[#7D612D]",
                    children: "Consultation Request Received"
                }, void 0, false, {
                    fileName: "[project]/src/components/forms/LeadForm.tsx",
                    lineNumber: 330,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "mt-2 font-serif text-3xl font-light uppercase leading-tight text-[#292824]",
                    children: [
                        "Thank You, ",
                        status.lead.fullName,
                        "."
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/forms/LeadForm.tsx",
                    lineNumber: 333,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mt-3 text-sm leading-relaxed text-[#5B5852]",
                    children: [
                        "Our villa renovation team has received your enquiry for your",
                        " ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                            className: "font-semibold text-[#292824]",
                            children: status.lead.propertyType
                        }, void 0, false, {
                            fileName: "[project]/src/components/forms/LeadForm.tsx",
                            lineNumber: 338,
                            columnNumber: 11
                        }, this),
                        " ",
                        "property in",
                        " ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                            className: "font-semibold text-[#292824]",
                            children: status.lead.villaLocation
                        }, void 0, false, {
                            fileName: "[project]/src/components/forms/LeadForm.tsx",
                            lineNumber: 342,
                            columnNumber: 11
                        }, this),
                        " ",
                        "(",
                        status.lead.renovationScope,
                        ")."
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/forms/LeadForm.tsx",
                    lineNumber: 336,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-5 border-t border-[#E4DED4] pt-4 text-sm text-[#5B5852]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "font-medium text-[#292824]",
                            children: "Next Step"
                        }, void 0, false, {
                            fileName: "[project]/src/components/forms/LeadForm.tsx",
                            lineNumber: 348,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-1",
                            children: [
                                "A dedicated renovation specialist will contact you on",
                                " ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-medium text-[#292824]",
                                    children: status.lead.phoneNumber
                                }, void 0, false, {
                                    fileName: "[project]/src/components/forms/LeadForm.tsx",
                                    lineNumber: 351,
                                    columnNumber: 13
                                }, this),
                                " ",
                                "to arrange your complimentary site assessment and discuss your requirements."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/forms/LeadForm.tsx",
                            lineNumber: 349,
                            columnNumber: 11
                        }, this),
                        !status.persistedToCrm ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-2 text-xs text-[#6B6760]",
                            children: [
                                "Preview mode note: Configure",
                                " ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                    className: "bg-[#EAE5DC] px-1 py-0.5 text-[11px] text-[#292824]",
                                    children: "LEAD_WEBHOOK_URL"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/forms/LeadForm.tsx",
                                    lineNumber: 360,
                                    columnNumber: 15
                                }, this),
                                " ",
                                "before campaign launch to forward enquiries to your CRM."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/forms/LeadForm.tsx",
                            lineNumber: 358,
                            columnNumber: 13
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/forms/LeadForm.tsx",
                    lineNumber: 347,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-6 flex flex-col gap-3 sm:flex-row",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            href: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMPANY_INFO"].whatsappBaseUrl}?text=${whatsappPrefill}`,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trackWhatsAppClick"])("form_thank_you"),
                            className: "w-full sm:w-auto",
                            children: "Message on WhatsApp"
                        }, void 0, false, {
                            fileName: "[project]/src/components/forms/LeadForm.tsx",
                            lineNumber: 368,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "outline-dark",
                            onClick: ()=>{
                                setValues(INITIAL_VALUES);
                                setErrors({});
                                setTouched({});
                                leadIdRef.current = null;
                                pendingSavePromiseRef.current = null;
                                setLeadId(null);
                                setStep(1);
                                setStatus({
                                    state: "idle"
                                });
                            },
                            className: "w-full sm:w-auto",
                            children: "Submit Another Enquiry"
                        }, void 0, false, {
                            fileName: "[project]/src/components/forms/LeadForm.tsx",
                            lineNumber: 377,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/forms/LeadForm.tsx",
                    lineNumber: 367,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/forms/LeadForm.tsx",
            lineNumber: 321,
            columnNumber: 7
        }, this);
    }
    const isBusy = status.state === "submitting";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "rounded-[6px] border border-white/60 bg-[#F8F6F1]/94 p-5 text-[#292824] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.42)] backdrop-blur-md sm:p-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                "aria-label": "Consultation progress",
                className: "mb-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                    className: "flex items-center justify-between gap-2.5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            className: "flex shrink-0 items-center gap-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true",
                                    className: `flex h-5 w-5 items-center justify-center rounded-full text-[9.5px] font-semibold tabular-nums transition-colors duration-300 ${step === 1 ? "bg-[#B99754] text-[#292824]" : "bg-[#B99754]/25 text-[#7D612D] ring-1 ring-[#B99754]"}`,
                                    children: "01"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/forms/LeadForm.tsx",
                                    lineNumber: 406,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-current": step === 1 ? "step" : undefined,
                                    className: `text-[10.5px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${step === 1 ? "text-[#292824]" : "text-[#7D612D]"}`,
                                    children: "Your Details"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/forms/LeadForm.tsx",
                                    lineNumber: 415,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/forms/LeadForm.tsx",
                            lineNumber: 405,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            "aria-hidden": "true",
                            className: "relative h-px flex-1 bg-[#E0D9CE]",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `absolute inset-y-0 left-0 bg-[#B99754] transition-[width] duration-300 ease-out ${step === 2 ? "w-full" : "w-1/2"}`
                            }, void 0, false, {
                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                lineNumber: 425,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/forms/LeadForm.tsx",
                            lineNumber: 424,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            className: "flex shrink-0 items-center gap-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true",
                                    className: `flex h-5 w-5 items-center justify-center rounded-full text-[9.5px] font-semibold tabular-nums transition-colors duration-300 ${step === 2 ? "bg-[#B99754] text-[#292824]" : "bg-[#EAE5DC] text-[#6B6760]"}`,
                                    children: "02"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/forms/LeadForm.tsx",
                                    lineNumber: 432,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-current": step === 2 ? "step" : undefined,
                                    className: `text-[10.5px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${step === 2 ? "text-[#292824]" : "text-[#6B6760]"}`,
                                    children: "Project Details"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/forms/LeadForm.tsx",
                                    lineNumber: 441,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/forms/LeadForm.tsx",
                            lineNumber: 431,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/forms/LeadForm.tsx",
                    lineNumber: 404,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/forms/LeadForm.tsx",
                lineNumber: 403,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b border-[#E2DBD0] pb-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: formHeadingId,
                        className: "font-serif text-xl font-normal uppercase leading-tight tracking-[0.01em] text-[#292824] sm:text-[1.4rem]",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_COPY"].formHeading
                    }, void 0, false, {
                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                        lineNumber: 453,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1 text-xs leading-snug text-[#6B6760]",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_COPY"].formDescription
                    }, void 0, false, {
                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                        lineNumber: 459,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/forms/LeadForm.tsx",
                lineNumber: 452,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                ref: formRef,
                onSubmit: handleFormSubmit,
                noValidate: true,
                "aria-labelledby": formHeadingId,
                className: "mt-3.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "visually-hidden",
                        "aria-hidden": "true",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: `${baseId}-hp`,
                                children: "Leave blank"
                            }, void 0, false, {
                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                lineNumber: 473,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: `${baseId}-hp`,
                                name: "contact_hp_token",
                                type: "text",
                                tabIndex: -1,
                                autoComplete: "new-password",
                                "data-lpignore": "true",
                                "data-1p-ignore": "true",
                                "data-bwignore": "true",
                                value: values.honeypot,
                                onChange: (e)=>setValues((prev)=>({
                                            ...prev,
                                            honeypot: e.target.value
                                        }))
                            }, void 0, false, {
                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                lineNumber: 474,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                        lineNumber: 472,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col justify-between",
                        children: [
                            step === 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: stepOneFocusRef,
                                tabIndex: -1,
                                className: "form-step-enter space-y-2.5 focus:outline-none",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$forms$2f$FormField$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FormField"], {
                                        id: `${baseId}-fullName`,
                                        name: "fullName",
                                        label: "Full Name",
                                        type: "text",
                                        autoComplete: "name",
                                        enterKeyHint: "next",
                                        placeholder: "Enter your full name",
                                        required: true,
                                        value: values.fullName,
                                        onChange: (e)=>updateField("fullName", e.target.value),
                                        onBlur: ()=>handleBlur("fullName"),
                                        error: touched.fullName ? errors.fullName : undefined
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                        lineNumber: 498,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$forms$2f$PhoneInput$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PhoneInput"], {
                                        id: `${baseId}-phoneNumber`,
                                        name: "phoneNumber",
                                        label: "Phone Number",
                                        enterKeyHint: "next",
                                        placeholder: "+971 52 193 4887",
                                        required: true,
                                        value: values.phoneNumber,
                                        onChange: (e)=>updateField("phoneNumber", e.target.value),
                                        onBlur: ()=>handleBlur("phoneNumber"),
                                        error: touched.phoneNumber ? errors.phoneNumber : undefined
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                        lineNumber: 513,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$forms$2f$SelectField$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectField"], {
                                        id: `${baseId}-villaLocation`,
                                        name: "villaLocation",
                                        label: "Villa Location",
                                        required: true,
                                        value: values.villaLocation,
                                        onChange: (e)=>updateField("villaLocation", e.target.value),
                                        onBlur: ()=>handleBlur("villaLocation"),
                                        error: touched.villaLocation ? errors.villaLocation : undefined,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                children: "Select your Dubai villa community"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                lineNumber: 536,
                                                columnNumber: 17
                                            }, this),
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$communities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ALL_DUBAI_COMMUNITY_GROUPS"].map((group)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("optgroup", {
                                                    label: group.category,
                                                    children: group.communities.map((community)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: community,
                                                            children: community
                                                        }, community, false, {
                                                            fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                            lineNumber: 540,
                                                            columnNumber: 23
                                                        }, this))
                                                }, group.category, false, {
                                                    fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                    lineNumber: 538,
                                                    columnNumber: 19
                                                }, this)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "Other Dubai Community",
                                                children: "Other Dubai Community"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                lineNumber: 546,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                        lineNumber: 526,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, "step-1", true, {
                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                lineNumber: 492,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: stepTwoFocusRef,
                                tabIndex: -1,
                                className: "form-step-enter space-y-2.5 focus:outline-none",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("fieldset", {
                                        className: "space-y-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("legend", {
                                                className: "text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#292824]",
                                                children: [
                                                    "Property Type",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        "aria-hidden": "true",
                                                        className: "ml-1 text-[#99793D]",
                                                        children: "*"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                        lineNumber: 562,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                lineNumber: 560,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-4 gap-1.5",
                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$communities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PROPERTY_TYPE_OPTIONS"].map((option)=>{
                                                    const inputId = `${baseId}-property-${option.value}`;
                                                    const isSelected = values.propertyType === option.value;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "relative",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                id: inputId,
                                                                type: "radio",
                                                                name: "propertyType",
                                                                value: option.value,
                                                                checked: isSelected,
                                                                onChange: (e)=>updateField("propertyType", e.target.value),
                                                                className: "peer visually-hidden"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                                lineNumber: 572,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                htmlFor: inputId,
                                                                className: `flex min-h-[42px] lg:min-h-[38px] flex-col items-center justify-center rounded-[3px] border px-2 py-1 text-center text-xs font-medium transition-colors duration-150 cursor-pointer peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#B99754] ${isSelected ? "border-[#B99754] bg-[#B99754]/18 text-[#292824] ring-1 ring-[#B99754]" : option.featured ? "border-[#B99754]/55 bg-[#EAE5DC]/65 text-[#292824] hover:border-[#B99754]" : "border-[#E0D9CE] bg-white/85 text-[#5A5751] hover:border-[#B99754] hover:text-[#292824]"}`,
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: option.label
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                                        lineNumber: 592,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    option.featured ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-[8.5px] font-semibold uppercase tracking-[0.14em] text-[#7D612D] leading-none",
                                                                        children: "Villa"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                                        lineNumber: 594,
                                                                        columnNumber: 29
                                                                    }, this) : null
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                                lineNumber: 583,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, option.value, true, {
                                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                        lineNumber: 571,
                                                        columnNumber: 23
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                lineNumber: 566,
                                                columnNumber: 17
                                            }, this),
                                            touched.propertyType && errors.propertyType ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                role: "alert",
                                                className: "text-[11px] font-medium leading-tight text-[#9B2C2C]",
                                                children: errors.propertyType
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                lineNumber: 604,
                                                columnNumber: 19
                                            }, this) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                        lineNumber: 559,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("fieldset", {
                                        className: "space-y-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("legend", {
                                                className: "text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#292824]",
                                                children: [
                                                    "Renovation Scope",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        "aria-hidden": "true",
                                                        className: "ml-1 text-[#99793D]",
                                                        children: "*"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                        lineNumber: 614,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                lineNumber: 612,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-2 gap-1.5",
                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$communities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RENOVATION_SCOPE_OPTIONS"].map((option)=>{
                                                    const inputId = `${baseId}-scope-${option.value}`;
                                                    const isSelected = values.renovationScope === option.value;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                id: inputId,
                                                                type: "radio",
                                                                name: "renovationScope",
                                                                value: option.value,
                                                                checked: isSelected,
                                                                onChange: (e)=>updateField("renovationScope", e.target.value),
                                                                className: "peer visually-hidden"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                                lineNumber: 624,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                htmlFor: inputId,
                                                                className: `flex min-h-[42px] lg:min-h-[38px] items-center justify-center rounded-[3px] border px-2.5 py-1 text-center text-xs font-medium transition-colors duration-150 cursor-pointer peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#B99754] ${isSelected ? "border-[#B99754] bg-[#B99754]/18 text-[#292824] ring-1 ring-[#B99754]" : "border-[#E0D9CE] bg-white/85 text-[#5A5751] hover:border-[#B99754] hover:text-[#292824]"}`,
                                                                children: option.label
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                                lineNumber: 635,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, option.value, true, {
                                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                        lineNumber: 623,
                                                        columnNumber: 23
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                lineNumber: 618,
                                                columnNumber: 17
                                            }, this),
                                            touched.renovationScope && errors.renovationScope ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                role: "alert",
                                                className: "text-[11px] font-medium leading-tight text-[#9B2C2C]",
                                                children: errors.renovationScope
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                lineNumber: 649,
                                                columnNumber: 19
                                            }, this) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                        lineNumber: 611,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$forms$2f$SelectField$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectField"], {
                                        id: `${baseId}-expectedBudget`,
                                        name: "expectedBudget",
                                        label: "Expected Budget",
                                        required: true,
                                        value: values.expectedBudget,
                                        onChange: (e)=>updateField("expectedBudget", e.target.value),
                                        onBlur: ()=>handleBlur("expectedBudget"),
                                        error: touched.expectedBudget ? errors.expectedBudget : undefined,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                children: "Select expected budget range"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                lineNumber: 667,
                                                columnNumber: 17
                                            }, this),
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$communities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EXPECTED_BUDGET_OPTIONS"].map((budget)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: budget,
                                                    children: budget
                                                }, budget, false, {
                                                    fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                    lineNumber: 669,
                                                    columnNumber: 19
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                        lineNumber: 655,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("fieldset", {
                                        className: "space-y-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("legend", {
                                                className: "text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#292824]",
                                                children: [
                                                    "Project Timeline",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        "aria-hidden": "true",
                                                        className: "ml-1 text-[#99793D]",
                                                        children: "*"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                        lineNumber: 679,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                lineNumber: 677,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-2 gap-1.5",
                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$communities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PROJECT_TIMELINE_OPTIONS"].map((timeline)=>{
                                                    const inputId = `${baseId}-timeline-${timeline}`;
                                                    const isSelected = values.projectTimeline === timeline;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                id: inputId,
                                                                type: "radio",
                                                                name: "projectTimeline",
                                                                value: timeline,
                                                                checked: isSelected,
                                                                onChange: (e)=>updateField("projectTimeline", e.target.value),
                                                                className: "peer visually-hidden"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                                lineNumber: 689,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                htmlFor: inputId,
                                                                className: `flex min-h-[42px] lg:min-h-[38px] items-center justify-center rounded-[3px] border px-2.5 py-1 text-center text-xs font-medium transition-colors duration-150 cursor-pointer peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#B99754] ${isSelected ? "border-[#B99754] bg-[#B99754]/18 text-[#292824] ring-1 ring-[#B99754]" : "border-[#E0D9CE] bg-white/85 text-[#5A5751] hover:border-[#B99754] hover:text-[#292824]"}`,
                                                                children: timeline
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                                lineNumber: 700,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, timeline, true, {
                                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                        lineNumber: 688,
                                                        columnNumber: 23
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                lineNumber: 683,
                                                columnNumber: 17
                                            }, this),
                                            touched.projectTimeline && errors.projectTimeline ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                role: "alert",
                                                className: "text-[11px] font-medium leading-tight text-[#9B2C2C]",
                                                children: errors.projectTimeline
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                lineNumber: 714,
                                                columnNumber: 19
                                            }, this) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                        lineNumber: 676,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, "step-2", true, {
                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                lineNumber: 552,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3.5 space-y-2",
                                children: [
                                    status.state === "error" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        role: "alert",
                                        className: "rounded-[3px] border border-[#9B2C2C]/40 bg-[#FFF8F8] px-3 py-2 text-[11px] leading-snug text-[#9B2C2C]",
                                        children: status.message
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                        lineNumber: 724,
                                        columnNumber: 15
                                    }, this) : null,
                                    step === 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        type: "submit",
                                        disabled: isBusy,
                                        className: "min-h-[44px] w-full rounded-[3px] bg-[#B99754] py-2.5 text-[#292824] hover:bg-[#C9A866]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "CONTINUE"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                lineNumber: 738,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "aria-hidden": "true",
                                                children: "→"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                lineNumber: 739,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                        lineNumber: 733,
                                        columnNumber: 15
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col-reverse gap-2 sm:flex-row",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                type: "button",
                                                variant: "outline-dark",
                                                disabled: isBusy,
                                                onClick: handleBackToStepOne,
                                                className: "min-h-[44px] rounded-[3px] border-[#D7CFC1] px-3.5 py-2.5 text-[11px] tracking-[0.14em] text-[#292824] hover:border-[#B99754] hover:bg-[#EAE5DC]/70 sm:w-auto",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        "aria-hidden": "true",
                                                        children: "←"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                        lineNumber: 750,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "BACK"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                        lineNumber: 751,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                lineNumber: 743,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                type: "submit",
                                                disabled: isBusy,
                                                className: "min-h-[44px] flex-1 rounded-[3px] bg-[#B99754] px-3.5 py-2.5 text-[11px] tracking-[0.14em] text-[#292824] hover:bg-[#C9A866] whitespace-nowrap",
                                                children: status.state === "submitting" ? "Submitting Request..." : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HERO_COPY"].ctaLabel
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                            lineNumber: 762,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            "aria-hidden": "true",
                                                            children: "→"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                            lineNumber: 763,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                    lineNumber: 761,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                lineNumber: 753,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                        lineNumber: 742,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-center text-[11.5px] text-[#6B6760]",
                                        children: [
                                            "Prefer WhatsApp?",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMPANY_INFO"].whatsappBaseUrl,
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trackWhatsAppClick"])("hero_form_footer"),
                                                className: "font-semibold text-[#292824] underline decoration-[#B99754] underline-offset-4 hover:text-[#7D612D]",
                                                children: "Chat directly with our Dubai team"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                                lineNumber: 772,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                                        lineNumber: 770,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/forms/LeadForm.tsx",
                                lineNumber: 722,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/forms/LeadForm.tsx",
                        lineNumber: 490,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/forms/LeadForm.tsx",
                lineNumber: 464,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/forms/LeadForm.tsx",
        lineNumber: 401,
        columnNumber: 5
    }, this);
}
_s(LeadForm, "vVRjGXswAixgYwgZae7IKfE8fgE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c = LeadForm;
var _c;
__turbopack_context__.k.register(_c, "LeadForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/forms/PhoneInput.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PhoneInput",
    ()=>PhoneInput
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function PhoneInput({ id, label, error, hint = "UAE (+971) or international number with country code", required, className = "", ...inputProps }) {
    const hintId = `${id}-hint`;
    const errorId = error ? `${id}-error` : undefined;
    const describedBy = [
        hintId,
        errorId
    ].filter(Boolean).join(" ");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-1",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                htmlFor: id,
                className: "text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#292824]",
                children: [
                    label,
                    required ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        className: "ml-1 text-[#99793D]",
                        children: "*"
                    }, void 0, false, {
                        fileName: "[project]/src/components/forms/PhoneInput.tsx",
                        lineNumber: 34,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/forms/PhoneInput.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                id: hintId,
                className: "text-[10.5px] leading-tight text-[#6B6760]",
                children: hint
            }, void 0, false, {
                fileName: "[project]/src/components/forms/PhoneInput.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                id: id,
                type: "tel",
                inputMode: "tel",
                autoComplete: "tel",
                autoCorrect: "off",
                autoCapitalize: "none",
                spellCheck: false,
                required: required,
                "aria-invalid": error ? "true" : undefined,
                "aria-describedby": describedBy,
                className: `min-h-[44px] lg:min-h-[40px] w-full rounded-[3px] border bg-white/90 px-3 py-1.5 text-sm text-[#292824] placeholder:text-[#7A756D] transition-colors duration-150 focus-visible:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#B99754] ${error ? "border-[#9B2C2C] bg-[#FFF8F8]" : "border-[#E0D9CE] hover:border-[#B99754]"} ${className}`,
                ...inputProps
            }, void 0, false, {
                fileName: "[project]/src/components/forms/PhoneInput.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                id: errorId,
                role: "alert",
                className: "text-[11px] font-medium leading-tight text-[#9B2C2C]",
                children: error
            }, void 0, false, {
                fileName: "[project]/src/components/forms/PhoneInput.tsx",
                lineNumber: 63,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/forms/PhoneInput.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_c = PhoneInput;
var _c;
__turbopack_context__.k.register(_c, "PhoneInput");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/forms/SelectField.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SelectField",
    ()=>SelectField
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function SelectField({ id, label, error, required, className = "", children, ...selectProps }) {
    const errorId = error ? `${id}-error` : undefined;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-1",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                htmlFor: id,
                className: "text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#292824]",
                children: [
                    label,
                    required ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        className: "ml-1 text-[#99793D]",
                        children: "*"
                    }, void 0, false, {
                        fileName: "[project]/src/components/forms/SelectField.tsx",
                        lineNumber: 29,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/forms/SelectField.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        id: id,
                        required: required,
                        "aria-invalid": error ? "true" : undefined,
                        "aria-describedby": errorId,
                        className: `min-h-[44px] lg:min-h-[40px] w-full appearance-none rounded-[3px] border bg-white/90 px-3 py-1.5 pr-9 text-sm text-[#292824] transition-colors duration-150 focus-visible:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#B99754] ${error ? "border-[#9B2C2C] bg-[#FFF8F8]" : "border-[#E0D9CE] hover:border-[#B99754]"} ${className}`,
                        ...selectProps,
                        children: children
                    }, void 0, false, {
                        fileName: "[project]/src/components/forms/SelectField.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        "aria-hidden": "true",
                        viewBox: "0 0 16 16",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "1.5",
                        className: "pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B6760]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M4 6l4 4 4-4",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }, void 0, false, {
                            fileName: "[project]/src/components/forms/SelectField.tsx",
                            lineNumber: 57,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/forms/SelectField.tsx",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/forms/SelectField.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this),
            error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                id: errorId,
                role: "alert",
                className: "text-[11px] font-medium leading-tight text-[#9B2C2C]",
                children: error
            }, void 0, false, {
                fileName: "[project]/src/components/forms/SelectField.tsx",
                lineNumber: 62,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/forms/SelectField.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
_c = SelectField;
var _c;
__turbopack_context__.k.register(_c, "SelectField");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/layout/Footer.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Footer",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/campaignConfig.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/analytics.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Container$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Container.tsx [app-client] (ecmascript)");
"use client";
;
;
;
;
;
function Footer() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "border-t border-[#E4DED4] bg-white py-14 pb-28 text-[#252522] lg:pb-14",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Container$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Container"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid gap-10 lg:grid-cols-12 lg:gap-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-3.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                            src: "/images/logo-emblem.png",
                                            alt: "Richman Interiors",
                                            width: 40,
                                            height: 51,
                                            loading: "lazy",
                                            className: "h-10 w-auto object-contain"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Footer.tsx",
                                            lineNumber: 15,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "font-serif text-xl font-medium uppercase tracking-[0.16em] text-[#252522]",
                                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMPANY_INFO"].name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                                    lineNumber: 24,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8A6B32]",
                                                    children: "Luxury Villa Renovation · Dubai"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                                    lineNumber: 27,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Footer.tsx",
                                            lineNumber: 23,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                    lineNumber: 14,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-5 max-w-md text-sm leading-relaxed text-[#5B5852]",
                                    children: "Bespoke interior design, premium materials and complete villa renovation solutions across Dubai."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                    lineNumber: 32,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Footer.tsx",
                            lineNumber: 13,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8A6B32]",
                                    children: "Dubai Office"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                    lineNumber: 39,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("address", {
                                    className: "mt-3 not-italic text-sm leading-relaxed text-[#5B5852]",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMPANY_INFO"].address
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                    lineNumber: 42,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-4 flex flex-col gap-2 text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMPANY_INFO"].phoneHref,
                                            className: "w-fit font-medium text-[#252522] transition-colors hover:text-[#AA8847]",
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMPANY_INFO"].phoneDisplay
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Footer.tsx",
                                            lineNumber: 46,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMPANY_INFO"].email}`,
                                            className: "w-fit text-[#252522] transition-colors hover:text-[#AA8847]",
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMPANY_INFO"].email
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Footer.tsx",
                                            lineNumber: 52,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMPANY_INFO"].whatsappBaseUrl,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trackWhatsAppClick"])("footer"),
                                            className: "mt-1 inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B32] underline decoration-[#C4A15C] underline-offset-4 hover:text-[#252522]",
                                            children: "WhatsApp Consultation"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Footer.tsx",
                                            lineNumber: 58,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                    lineNumber: 45,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Footer.tsx",
                            lineNumber: 38,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8A6B32]",
                                    children: "Explore"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                    lineNumber: 71,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "mt-3 space-y-2.5 text-sm text-[#5B5852]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "#services",
                                                className: "transition-colors hover:text-[#252522]",
                                                children: "Renovation Services"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 76,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Footer.tsx",
                                            lineNumber: 75,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "#our-process",
                                                className: "transition-colors hover:text-[#252522]",
                                                children: "Our Process"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 81,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Footer.tsx",
                                            lineNumber: 80,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "#communities",
                                                className: "transition-colors hover:text-[#252522]",
                                                children: "Dubai Villa Communities"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 86,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Footer.tsx",
                                            lineNumber: 85,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "#faqs",
                                                className: "transition-colors hover:text-[#252522]",
                                                children: "Frequently Asked Questions"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 91,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Footer.tsx",
                                            lineNumber: 90,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMPANY_INFO"].website,
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                className: "transition-colors hover:text-[#252522]",
                                                children: "Main Website"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Footer.tsx",
                                                lineNumber: 96,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Footer.tsx",
                                            lineNumber: 95,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                    lineNumber: 74,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Footer.tsx",
                            lineNumber: 70,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/Footer.tsx",
                    lineNumber: 12,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-12 flex flex-col gap-4 border-t border-[#E4DED4] pt-6 text-xs text-[#716E68] sm:flex-row sm:items-center sm:justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                "© ",
                                new Date().getFullYear(),
                                " ",
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMPANY_INFO"].name,
                                ". Dubai, UAE."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Footer.tsx",
                            lineNumber: 110,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-6 uppercase tracking-[0.18em]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMPANY_INFO"].socials.instagram,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "transition-colors hover:text-[#252522]",
                                    children: "Instagram"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                    lineNumber: 112,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMPANY_INFO"].socials.facebook,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "transition-colors hover:text-[#252522]",
                                    children: "Facebook"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                    lineNumber: 120,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMPANY_INFO"].socials.youtube,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "transition-colors hover:text-[#252522]",
                                    children: "YouTube"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Footer.tsx",
                                    lineNumber: 128,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Footer.tsx",
                            lineNumber: 111,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/Footer.tsx",
                    lineNumber: 109,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/layout/Footer.tsx",
            lineNumber: 11,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/Footer.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
_c = Footer;
var _c;
__turbopack_context__.k.register(_c, "Footer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/layout/Header.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/analytics.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Container$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Container.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const LEFT_NAV_ITEMS = [
    {
        label: "Services",
        href: "#services",
        sectionId: "services"
    },
    {
        label: "Our Process",
        href: "#our-process",
        sectionId: "our-process"
    },
    {
        label: "Communities",
        href: "#communities",
        sectionId: "communities"
    }
];
const RIGHT_NAV_ITEM = {
    label: "FAQs",
    href: "#faqs",
    sectionId: "faqs"
};
const ALL_NAV_ITEMS = [
    ...LEFT_NAV_ITEMS,
    RIGHT_NAV_ITEM
];
function Header() {
    _s();
    const [menuOpen, setMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [scrolled, setScrolled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [activeSection, setActiveSection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Header.useEffect": ()=>{
            const handleScroll = {
                "Header.useEffect.handleScroll": ()=>{
                    setScrolled(window.scrollY > 32);
                }
            }["Header.useEffect.handleScroll"];
            handleScroll();
            window.addEventListener("scroll", handleScroll, {
                passive: true
            });
            return ({
                "Header.useEffect": ()=>window.removeEventListener("scroll", handleScroll)
            })["Header.useEffect"];
        }
    }["Header.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Header.useEffect": ()=>{
            const sections = ALL_NAV_ITEMS.map({
                "Header.useEffect.sections": (item)=>document.getElementById(item.sectionId)
            }["Header.useEffect.sections"]).filter({
                "Header.useEffect.sections": (el)=>el !== null
            }["Header.useEffect.sections"]);
            if (sections.length === 0) return;
            const observer = new IntersectionObserver({
                "Header.useEffect": (entries)=>{
                    for (const entry of entries){
                        if (entry.isIntersecting) {
                            setActiveSection(entry.target.id);
                        }
                    }
                }
            }["Header.useEffect"], {
                rootMargin: "-35% 0px -55% 0px",
                threshold: 0
            });
            for (const sec of sections)observer.observe(sec);
            return ({
                "Header.useEffect": ()=>observer.disconnect()
            })["Header.useEffect"];
        }
    }["Header.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Header.useEffect": ()=>{
            if (!menuOpen) return;
            const prevOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";
            const onKeyDown = {
                "Header.useEffect.onKeyDown": (e)=>{
                    if (e.key === "Escape") setMenuOpen(false);
                }
            }["Header.useEffect.onKeyDown"];
            window.addEventListener("keydown", onKeyDown);
            return ({
                "Header.useEffect": ()=>{
                    document.body.style.overflow = prevOverflow;
                    window.removeEventListener("keydown", onKeyDown);
                }
            })["Header.useEffect"];
        }
    }["Header.useEffect"], [
        menuOpen
    ]);
    const handleBookClick = ()=>{
        setMenuOpen(false);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trackCTAClick"])("Book Consultation", "header");
    };
    const navLinkClass = (isActive)=>`relative py-1.5 text-[11.5px] font-medium tracking-[0.16em] uppercase transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B99754] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:origin-left after:bg-[#B99754] after:transition-transform after:duration-250 after:ease-out ${isActive ? "text-white after:scale-x-100" : "text-white/85 hover:text-white after:scale-x-0 hover:after:scale-x-100"}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: `fixed inset-x-0 top-0 z-40 transition-[height,background-color,border-color,backdrop-filter] duration-300 ease-out ${scrolled ? "h-16 border-b border-white/10 bg-[#292824]/92 backdrop-blur-md" : "h-20 border-b border-white/10 bg-gradient-to-b from-[#1A1916]/60 via-[#1A1916]/25 to-transparent backdrop-blur-[2px]"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Container$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Container"], {
                className: "h-full",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hidden h-full lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                "aria-label": "Primary Left",
                                className: "justify-self-start",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "flex items-center gap-7 xl:gap-9",
                                    children: LEFT_NAV_ITEMS.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: item.href,
                                                className: navLinkClass(activeSection === item.sectionId),
                                                children: item.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                lineNumber: 100,
                                                columnNumber: 19
                                            }, this)
                                        }, item.href, false, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 99,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 97,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 96,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#top",
                                "aria-label": "Richman Interiors — Back to top",
                                className: "group justify-self-center flex items-center gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B99754]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                        src: "/images/logo-emblem.png",
                                        alt: "Richman Interiors",
                                        width: 34,
                                        height: 44,
                                        priority: true,
                                        className: `w-auto object-contain transition-[height] duration-300 ${scrolled ? "h-7" : "h-8"}`
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 116,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex flex-col items-start leading-none",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-serif text-lg font-normal uppercase tracking-[0.24em] text-white xl:text-[1.2rem]",
                                                children: "Richman"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                lineNumber: 126,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mt-0.5 text-[8.5px] font-medium uppercase tracking-[0.34em] text-white/75",
                                                children: "Interiors"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                lineNumber: 129,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 125,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 111,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                "aria-label": "Primary Right",
                                className: "justify-self-end flex items-center gap-7 xl:gap-9",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: RIGHT_NAV_ITEM.href,
                                        className: navLinkClass(activeSection === RIGHT_NAV_ITEM.sectionId),
                                        children: RIGHT_NAV_ITEM.label
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 139,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "#consultation-form",
                                        onClick: handleBookClick,
                                        className: "inline-flex min-h-[38px] items-center rounded-[2px] bg-[#B99754] px-4.5 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#292824] transition-colors duration-200 hover:bg-[#C9A866] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white",
                                        children: "Book Consultation"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 146,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 135,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 95,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex h-full items-center justify-between gap-3 lg:hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#top",
                                onClick: ()=>setMenuOpen(false),
                                "aria-label": "Richman Interiors — Back to top",
                                className: "flex items-center gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B99754]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                        src: "/images/logo-emblem.png",
                                        alt: "Richman Interiors",
                                        width: 34,
                                        height: 44,
                                        priority: true,
                                        className: "h-8 w-auto object-contain"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 164,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex flex-col leading-none",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-serif text-base font-normal uppercase tracking-[0.2em] text-white sm:text-lg",
                                                children: "Richman"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                lineNumber: 173,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mt-0.5 text-[8px] font-medium uppercase tracking-[0.3em] text-white/75",
                                                children: "Interiors"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                lineNumber: 176,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 172,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 158,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "#consultation-form",
                                        onClick: handleBookClick,
                                        className: "inline-flex min-h-[38px] items-center rounded-[2px] bg-[#B99754] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#292824] transition-colors duration-200 hover:bg-[#C9A866]",
                                        children: "Book Consultation"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 183,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-expanded": menuOpen,
                                        "aria-controls": "mobile-nav-drawer",
                                        "aria-label": menuOpen ? "Close navigation menu" : "Open navigation menu",
                                        onClick: ()=>setMenuOpen((prev)=>!prev),
                                        className: "inline-flex h-10 w-10 items-center justify-center text-white transition-colors hover:text-[#B99754] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99754] cursor-pointer",
                                        children: menuOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            "aria-hidden": "true",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "1.5",
                                            className: "h-5 w-5",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M6 6l12 12M18 6L6 18",
                                                strokeLinecap: "round"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                lineNumber: 210,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 202,
                                            columnNumber: 17
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            "aria-hidden": "true",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "1.5",
                                            className: "h-5 w-5",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M4 7h16M4 12h16M4 17h16",
                                                strokeLinecap: "round"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                lineNumber: 221,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Header.tsx",
                                            lineNumber: 213,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 191,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 182,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 157,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Header.tsx",
                lineNumber: 93,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "mobile-nav-drawer",
                "aria-hidden": !menuOpen,
                inert: !menuOpen || undefined,
                className: `fixed inset-x-0 bottom-0 overflow-y-auto border-t border-white/10 bg-[#292824] text-white transition-[opacity,transform] duration-250 ease-out lg:hidden ${scrolled ? "top-16" : "top-20"} ${menuOpen ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    "aria-label": "Mobile Navigation",
                    className: "flex min-h-full flex-col justify-between px-6 py-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "divide-y divide-white/10 border-y border-white/10",
                            children: ALL_NAV_ITEMS.map((item, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: item.href,
                                        onClick: ()=>setMenuOpen(false),
                                        className: "flex min-h-[56px] items-center justify-between py-4 font-serif text-2xl font-light uppercase tracking-[0.06em] text-[#F8F6F1] transition-colors hover:text-[#B99754]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: item.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                lineNumber: 252,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-sans text-[11px] font-medium tabular-nums tracking-[0.2em] text-[#B99754]",
                                                children: String(idx + 1).padStart(2, "0")
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Header.tsx",
                                                lineNumber: 253,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 247,
                                        columnNumber: 17
                                    }, this)
                                }, item.href, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 246,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 244,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "pt-8",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#consultation-form",
                                onClick: handleBookClick,
                                className: "flex min-h-[48px] w-full items-center justify-center rounded-[2px] bg-[#B99754] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#292824] transition-colors hover:bg-[#C9A866]",
                                children: "Book Consultation"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 262,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 261,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/Header.tsx",
                    lineNumber: 240,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Header.tsx",
                lineNumber: 230,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Header.tsx",
        lineNumber: 87,
        columnNumber: 5
    }, this);
}
_s(Header, "B8/D/SNMF5NsX/LCUpsy077UhxQ=");
_c = Header;
var _c;
__turbopack_context__.k.register(_c, "Header");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/layout/MobileCTA.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MobileCTA",
    ()=>MobileCTA
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/analytics.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function MobileCTA() {
    _s();
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MobileCTA.useEffect": ()=>{
            const formElement = document.getElementById("consultation-form");
            if (!formElement) return;
            const observer = new IntersectionObserver({
                "MobileCTA.useEffect": (entries)=>{
                    const entry = entries[0];
                    if (!entry) return;
                    const isFormInView = entry.isIntersecting;
                    const isAboveForm = entry.boundingClientRect.top > 0;
                    setVisible(!isFormInView && !isAboveForm);
                }
            }["MobileCTA.useEffect"], {
                threshold: 0.1
            });
            observer.observe(formElement);
            return ({
                "MobileCTA.useEffect": ()=>observer.disconnect()
            })["MobileCTA.useEffect"];
        }
    }["MobileCTA.useEffect"], []);
    if (!visible) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-x-0 bottom-0 z-30 border-t border-[#E4DED4] bg-white/95 px-4 py-3 backdrop-blur-sm lg:hidden",
        style: {
            paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))"
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
            href: "#consultation-form",
            onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trackCTAClick"])("BOOK YOUR CONSULTATION", "sticky_mobile"),
            className: "flex min-h-[48px] w-full items-center justify-center bg-[#C4A15C] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#252522] transition-colors hover:bg-[#AA8847]",
            children: "BOOK YOUR CONSULTATION"
        }, void 0, false, {
            fileName: "[project]/src/components/layout/MobileCTA.tsx",
            lineNumber: 35,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/MobileCTA.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
_s(MobileCTA, "cz/DzCD06IMMsoBJ0A1IgCy1P5M=");
_c = MobileCTA;
var _c;
__turbopack_context__.k.register(_c, "MobileCTA");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/sections/CommunitiesSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CommunitiesSection",
    ()=>CommunitiesSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_sans_4b98dc$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[next]/internal/font/google/instrument_sans_4b98dc.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$communities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/communities.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/analytics.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
const SPEED = 45; // pixels per second
/** First sentence (or first half) in white, the rest in grey. */ function splitTone(text) {
    const sentence = text.match(/^(.+?[.!?:—])\s+(.+)$/);
    if (sentence) return [
        sentence[1],
        sentence[2]
    ];
    const words = text.split(" ");
    const cut = Math.ceil(words.length / 2);
    return [
        words.slice(0, cut).join(" "),
        words.slice(cut).join(" ")
    ];
}
function Arrow() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        "aria-hidden": "true",
        viewBox: "0 0 20 14",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        className: "h-3.5 w-5 shrink-0",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M0 7h18M12 1l6 6-6 6"
        }, void 0, false, {
            fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
            lineNumber: 29,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
_c = Arrow;
function CommunitiesSection() {
    _s();
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // [] means static wrapped pills. Otherwise: how often each row repeats per loop half.
    const [repeats, setRepeats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [paused, setPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const pausedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const tweensRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const looping = repeats.length > 0;
    const names = [
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$communities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FEATURED_COMMUNITIES"]
    ];
    const rowCount = names.length > 8 ? 3 : names.length > 3 ? 2 : 1;
    const perRow = Math.max(1, Math.ceil(names.length / rowCount));
    const rows = Array.from({
        length: rowCount
    }, (_, r)=>names.slice(r * perRow, (r + 1) * perRow)).filter((row)=>row.length > 0);
    const [headingLead, headingTail] = splitTone(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$communities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMMUNITIES_SECTION_COPY"].heading);
    // 1. Measure each row, so that one loop half is always wider than the screen.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CommunitiesSection.useEffect": ()=>{
            const area = sectionRef.current?.querySelector("[data-rows]");
            if (!area) return;
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
            let cancelled = false;
            const measure = {
                "CommunitiesSection.useEffect.measure": ()=>{
                    if (cancelled) return;
                    if (reduced.matches) return setRepeats([]);
                    const next = Array.from(area.querySelectorAll("[data-track]"), {
                        "CommunitiesSection.useEffect.measure.next": (track)=>{
                            const originals = track.querySelectorAll("[data-original]");
                            const width = Array.from(originals).reduce({
                                "CommunitiesSection.useEffect.measure.next.width": (sum, el)=>sum + el.offsetWidth
                            }["CommunitiesSection.useEffect.measure.next.width"], 0);
                            return width > 0 ? Math.ceil(area.clientWidth / width) : 1;
                        }
                    }["CommunitiesSection.useEffect.measure.next"]);
                    setRepeats({
                        "CommunitiesSection.useEffect.measure": (prev)=>prev.join() === next.join() ? prev : next
                    }["CommunitiesSection.useEffect.measure"]);
                }
            }["CommunitiesSection.useEffect.measure"];
            // The pills are the same size in both layouts, so they can be measured in either.
            const observer = new ResizeObserver(measure);
            observer.observe(area);
            reduced.addEventListener("change", measure);
            document.fonts.ready.then(measure);
            return ({
                "CommunitiesSection.useEffect": ()=>{
                    cancelled = true;
                    observer.disconnect();
                    reduced.removeEventListener("change", measure);
                }
            })["CommunitiesSection.useEffect"];
        }
    }["CommunitiesSection.useEffect"], []);
    // 2. Run the endless loop. Scrolling speeds it up and sets its direction.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CommunitiesSection.useEffect": ()=>{
            const section = sectionRef.current;
            if (!section || repeats.length === 0) return;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
            const cleanups = [];
            const tracks = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].utils.toArray("[data-track]", section);
            const tweens = tracks.map({
                "CommunitiesSection.useEffect.tweens": (track, i)=>{
                    const reverse = i % 2 === 1;
                    const half = track.scrollWidth / 2;
                    const tween = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].fromTo(track, {
                        xPercent: reverse ? -50 : 0
                    }, {
                        xPercent: reverse ? 0 : -50,
                        duration: half / SPEED,
                        ease: "none",
                        repeat: -1
                    });
                    // Start deep into the loop so it can also run backwards.
                    tween.totalTime(tween.duration() * 1000);
                    const row = track.parentElement;
                    let hovered = false;
                    let focused = false;
                    const sync = {
                        "CommunitiesSection.useEffect.tweens.sync": ()=>tween.paused(hovered || focused || pausedRef.current)
                    }["CommunitiesSection.useEffect.tweens.sync"];
                    const onEnter = {
                        "CommunitiesSection.useEffect.tweens.onEnter": (e)=>{
                            if (e.pointerType === "mouse") {
                                hovered = true;
                                sync();
                            }
                        }
                    }["CommunitiesSection.useEffect.tweens.onEnter"];
                    const onLeave = {
                        "CommunitiesSection.useEffect.tweens.onLeave": ()=>{
                            hovered = false;
                            sync();
                        }
                    }["CommunitiesSection.useEffect.tweens.onLeave"];
                    const onFocusIn = {
                        "CommunitiesSection.useEffect.tweens.onFocusIn": (e)=>{
                            const button = e.target;
                            if (!button.matches(":focus-visible")) return;
                            focused = true;
                            sync();
                            // Move the row so that the focused name is on screen.
                            const item = button.parentElement;
                            const p = Math.max(0, item.offsetLeft - 24) / half % 1;
                            // Stay just inside the loop: at the exact edge the clone would be shown instead.
                            const q = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].utils.clamp(0.00001, 0.99999, reverse ? 1 - p : p);
                            tween.totalTime(tween.duration() * (1000 + q));
                        }
                    }["CommunitiesSection.useEffect.tweens.onFocusIn"];
                    const onFocusOut = {
                        "CommunitiesSection.useEffect.tweens.onFocusOut": (e)=>{
                            if (row.contains(e.relatedTarget)) return;
                            focused = false;
                            sync();
                        }
                    }["CommunitiesSection.useEffect.tweens.onFocusOut"];
                    row.addEventListener("pointerenter", onEnter);
                    row.addEventListener("pointerleave", onLeave);
                    row.addEventListener("focusin", onFocusIn);
                    row.addEventListener("focusout", onFocusOut);
                    cleanups.push({
                        "CommunitiesSection.useEffect.tweens": ()=>{
                            row.removeEventListener("pointerenter", onEnter);
                            row.removeEventListener("pointerleave", onLeave);
                            row.removeEventListener("focusin", onFocusIn);
                            row.removeEventListener("focusout", onFocusOut);
                        }
                    }["CommunitiesSection.useEffect.tweens"]);
                    sync();
                    return tween;
                }
            }["CommunitiesSection.useEffect.tweens"]);
            tweensRef.current = tweens;
            const trigger = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].create({
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                onUpdate (self) {
                    const boost = Math.min(4, Math.abs(self.getVelocity()) / 400);
                    tweens.forEach({
                        "CommunitiesSection.useEffect.trigger": (tween)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].killTweensOf(tween);
                            tween.timeScale(self.direction * (1 + boost));
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].to(tween, {
                                timeScale: self.direction,
                                duration: 0.9
                            });
                        }
                    }["CommunitiesSection.useEffect.trigger"]);
                }
            });
            return ({
                "CommunitiesSection.useEffect": ()=>{
                    cleanups.forEach({
                        "CommunitiesSection.useEffect": (fn)=>fn()
                    }["CommunitiesSection.useEffect"]);
                    trigger.kill();
                    tweens.forEach({
                        "CommunitiesSection.useEffect": (tween)=>{
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].killTweensOf(tween);
                            tween.revert();
                        }
                    }["CommunitiesSection.useEffect"]);
                    tweensRef.current = [];
                }
            })["CommunitiesSection.useEffect"];
        }
    }["CommunitiesSection.useEffect"], [
        repeats
    ]);
    const togglePause = ()=>{
        pausedRef.current = !pausedRef.current;
        setPaused(pausedRef.current);
        tweensRef.current.forEach((tween)=>tween.paused(pausedRef.current));
    };
    const handleSelectCommunity = (community)=>{
        window.dispatchEvent(new CustomEvent("richman:select-community", {
            detail: {
                community
            }
        }));
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trackCTAClick"])(`community_${community}`, "communities_section");
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById("consultation-form")?.scrollIntoView({
            behavior: reduceMotion ? "auto" : "smooth"
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        id: "communities",
        "aria-labelledby": "communities-heading",
        className: `${__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_sans_4b98dc$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].className} overflow-clip bg-[#171918] py-20 text-white lg:py-36`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "grid gap-10 px-6 sm:px-10 lg:grid-cols-[725fr_976fr] lg:gap-0 lg:px-[5.27vw]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lg:pr-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mb-5 text-base font-semibold",
                                children: "Dubai villa communities"
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                                lineNumber: 201,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "communities-heading",
                                className: "max-w-[15ch] text-[clamp(2.5rem,3.7vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.035em]",
                                children: [
                                    headingLead,
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#737573]",
                                        children: headingTail
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                                        lineNumber: 203,
                                        columnNumber: 27
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                                lineNumber: 202,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                        lineNumber: 200,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lg:pt-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "max-w-[900px] text-[clamp(1.375rem,1.7vw,2rem)] font-medium leading-[1.2] tracking-[-0.025em]",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$communities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COMMUNITIES_SECTION_COPY"].description
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                                lineNumber: 208,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#faqs",
                                className: "group mt-10 inline-flex min-h-[58px] items-center gap-4 rounded-full bg-white px-8 py-3 text-[17px] font-medium text-[#171918] transition-colors hover:bg-[#E9E9E7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
                                children: [
                                    "View all Dubai areas covered in FAQs",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Arrow, {}, void 0, false, {
                                        fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                                        lineNumber: 213,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                                lineNumber: 211,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                        lineNumber: 207,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                lineNumber: 199,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-16 flex items-center justify-between gap-4 px-6 sm:px-10 lg:mt-24 lg:px-[5.27vw]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-base text-white/60",
                        children: "Select your community to start an enquiry"
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                        lineNumber: 219,
                        columnNumber: 9
                    }, this),
                    looping && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: togglePause,
                        "aria-pressed": paused,
                        className: "min-h-[44px] shrink-0 cursor-pointer text-sm text-white/60 underline underline-offset-4 hover:text-white",
                        children: [
                            paused ? "Play" : "Pause",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sr-only",
                                children: " moving community list"
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                                lineNumber: 223,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                        lineNumber: 221,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                lineNumber: 218,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "data-rows": true,
                className: looping ? "mt-6 overflow-clip" : "mt-6 flex flex-wrap px-6 sm:px-10 lg:px-[5.27vw]",
                children: rows.map((row, rowIndex)=>{
                    const copies = looping ? (repeats[rowIndex] ?? 1) * 2 : 1;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: looping ? "py-1.5 lg:py-2" : "contents",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            "data-track": true,
                            role: "list",
                            className: looping ? "flex w-max will-change-transform" : "contents",
                            children: Array.from({
                                length: copies
                            }, (_, copy)=>row.map((community)=>{
                                    const isClone = copy > 0;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        "data-original": isClone ? undefined : "",
                                        // Spacing lives on the item so both loop halves are exactly equal.
                                        className: looping ? "pr-3 lg:pr-4" : "py-1.5 pr-3 lg:pr-4",
                                        "aria-hidden": isClone || undefined,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            tabIndex: isClone ? -1 : undefined,
                                            onClick: ()=>handleSelectCommunity(community),
                                            className: "group flex min-h-[52px] cursor-pointer items-center gap-4 whitespace-nowrap rounded-full border border-white/25 px-6 text-left text-lg font-medium tracking-[-0.015em] transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#171918] focus-visible:bg-white focus-visible:text-[#171918] lg:min-h-[72px] lg:gap-5 lg:px-9 lg:text-[clamp(1.25rem,1.65vw,2rem)]",
                                            children: [
                                                community,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "transition-transform duration-300 group-hover:-rotate-45 motion-reduce:transition-none",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Arrow, {}, void 0, false, {
                                                        fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                                                        lineNumber: 254,
                                                        columnNumber: 29
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                                                    lineNumber: 253,
                                                    columnNumber: 27
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                                            lineNumber: 246,
                                            columnNumber: 25
                                        }, this)
                                    }, `${community}-${copy}`, false, {
                                        fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                                        lineNumber: 239,
                                        columnNumber: 23
                                    }, this);
                                }))
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                            lineNumber: 234,
                            columnNumber: 15
                        }, this)
                    }, rowIndex, false, {
                        fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                        lineNumber: 233,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
                lineNumber: 229,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/sections/CommunitiesSection.tsx",
        lineNumber: 193,
        columnNumber: 5
    }, this);
}
_s(CommunitiesSection, "l2Jbemt31MGl8EMkqEOPqE1o+y0=");
_c1 = CommunitiesSection;
var _c, _c1;
__turbopack_context__.k.register(_c, "Arrow");
__turbopack_context__.k.register(_c1, "CommunitiesSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/sections/FinalCTASection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FinalCTASection",
    ()=>FinalCTASection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/campaignConfig.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/analytics.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Container$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Container.tsx [app-client] (ecmascript)");
"use client";
;
;
;
;
;
;
function FinalCTASection() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "final-cta",
        "aria-labelledby": "final-cta-heading",
        className: "relative overflow-hidden border-t border-[#E4DED4] bg-[#EEE8DE] py-24 text-[#252522] sm:py-28 lg:py-36",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                        src: "/images/service-living-dining.jpg",
                        alt: "Sunlit luxury Dubai villa interior with warm ivory and travertine finishes by Richman Interiors",
                        fill: true,
                        loading: "lazy",
                        sizes: "100vw",
                        className: "object-cover object-center"
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/FinalCTASection.tsx",
                        lineNumber: 17,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": "true",
                        className: "absolute inset-0 bg-[#F8F6F1]/84"
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/FinalCTASection.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/FinalCTASection.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Container$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Container"], {
                className: "relative z-10 text-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "scroll-reveal mx-auto max-w-3xl",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8A6B32]",
                            children: "PRIVATE CONSULTATION"
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/FinalCTASection.tsx",
                            lineNumber: 33,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            id: "final-cta-heading",
                            className: "mt-4 font-serif text-4xl font-light uppercase leading-[1.06] tracking-[-0.015em] text-[#252522] sm:text-5xl lg:text-6xl",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FINAL_CTA_COPY"].heading
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/FinalCTASection.tsx",
                            lineNumber: 36,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mx-auto mt-6 max-w-xl space-y-3 text-base leading-[1.7] text-[#4A4742] sm:text-lg",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FINAL_CTA_COPY"].paragraphs.map((paragraph, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: paragraph
                                }, idx, false, {
                                    fileName: "[project]/src/components/sections/FinalCTASection.tsx",
                                    lineNumber: 44,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/FinalCTASection.tsx",
                            lineNumber: 42,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-9 flex justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                href: "#consultation-form",
                                onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$analytics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["trackCTAClick"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FINAL_CTA_COPY"].ctaLabel, "final_cta_section"),
                                children: [
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$campaignConfig$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FINAL_CTA_COPY"].ctaLabel,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        "aria-hidden": "true",
                                        viewBox: "0 0 24 12",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "1.5",
                                        className: "h-3 w-5 transition-transform duration-200 group-hover:translate-x-1",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M0 6h22M17 1l5 5-5 5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/sections/FinalCTASection.tsx",
                                            lineNumber: 64,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/FinalCTASection.tsx",
                                        lineNumber: 56,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/FinalCTASection.tsx",
                                lineNumber: 49,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/FinalCTASection.tsx",
                            lineNumber: 48,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/sections/FinalCTASection.tsx",
                    lineNumber: 32,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/sections/FinalCTASection.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/sections/FinalCTASection.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = FinalCTASection;
var _c;
__turbopack_context__.k.register(_c, "FinalCTASection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/sections/IntroductionMotion.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "IntroductionMotion",
    ()=>IntroductionMotion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function IntroductionMotion({ children }) {
    _s();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "IntroductionMotion.useEffect": ()=>{
            const root = rootRef.current;
            if (!root) return;
            const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (prefersReduced || typeof IntersectionObserver === "undefined") {
                return;
            }
            const revealEls = Array.from(root.querySelectorAll("[data-reveal]"));
            const lineEls = Array.from(root.querySelectorAll("[data-line]"));
            const observer = new IntersectionObserver({
                "IntroductionMotion.useEffect": (entries)=>{
                    for (const entry of entries){
                        if (!entry.isIntersecting) continue;
                        const el = entry.target;
                        if (el.hasAttribute("data-line")) {
                            el.style.transform = "scaleX(1)";
                        } else {
                            el.style.opacity = "1";
                            el.style.transform = "translateY(0)";
                        }
                        observer.unobserve(el);
                    }
                }
            }["IntroductionMotion.useEffect"], {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            });
            for (const el of revealEls){
                const rect = el.getBoundingClientRect();
                if (rect.top > window.innerHeight * 0.92) {
                    el.style.opacity = "0";
                    el.style.transform = "translateY(14px)";
                    el.style.transition = "opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)";
                    observer.observe(el);
                }
            }
            for (const el of lineEls){
                const rect = el.getBoundingClientRect();
                if (rect.top > window.innerHeight * 0.92) {
                    el.style.transformOrigin = "left center";
                    el.style.transform = "scaleX(0)";
                    el.style.transition = "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)";
                    observer.observe(el);
                }
            }
            return ({
                "IntroductionMotion.useEffect": ()=>observer.disconnect()
            })["IntroductionMotion.useEffect"];
        }
    }["IntroductionMotion.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/sections/IntroductionMotion.tsx",
        lineNumber: 72,
        columnNumber: 10
    }, this);
}
_s(IntroductionMotion, "Bbi/gSzGuaeygbnzN31K04tsrQ0=");
_c = IntroductionMotion;
var _c;
__turbopack_context__.k.register(_c, "IntroductionMotion");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/sections/ProcessIllustration.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProcessIllustration",
    ()=>ProcessIllustration
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
// Five permanently rooted cypress positions along the diagonal ground line:
// y(x) = 196 - (82 / 396) * (x - 12)
const FIXED_TREES = [
    {
        x: 64,
        y: 185.23,
        scale: 0.92
    },
    {
        x: 136,
        y: 170.32,
        scale: 1.0
    },
    {
        x: 208,
        y: 155.41,
        scale: 0.88
    },
    {
        x: 280,
        y: 140.5,
        scale: 0.8
    },
    {
        x: 352,
        y: 125.59,
        scale: 0.72
    }
];
const CYPRESS_BODY_PATH = "M 0 -16 C -6.8 -18 -9.6 -29 -8.2 -47 C -6.8 -66 -7.4 -89 -4.1 -112 C -2.4 -124 -0.9 -132 0 -137 C 1.0 -132 2.5 -124 4.1 -112 C 7.4 -89 6.8 -66 8.3 -47 C 9.7 -29 6.8 -18 0 -16 Z";
function ProcessIllustration({ activeStep }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative mt-4 w-full max-w-[340px] sm:max-w-[400px] lg:max-w-none",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 420 210",
            fill: "none",
            "aria-hidden": "true",
            className: "process-svg-root block h-auto w-full overflow-visible",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                    x1: "12",
                    y1: "196",
                    x2: "408",
                    y2: "114",
                    stroke: "#C4A15C",
                    strokeOpacity: "0.65",
                    strokeWidth: "1.2",
                    strokeLinecap: "round"
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/ProcessIllustration.tsx",
                    lineNumber: 34,
                    columnNumber: 9
                }, this),
                FIXED_TREES.map((tree, index)=>{
                    const isActive = index === activeStep;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        transform: `translate(${tree.x}, ${tree.y}) scale(${tree.scale})`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                x1: "0",
                                y1: "0",
                                x2: "0",
                                y2: "-17",
                                stroke: "#D9C9AF",
                                strokeWidth: "1.4",
                                strokeLinecap: "round"
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/ProcessIllustration.tsx",
                                lineNumber: 55,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: CYPRESS_BODY_PATH,
                                stroke: "#C4A15C",
                                strokeOpacity: "0.58",
                                strokeWidth: "1.2",
                                strokeLinejoin: "round",
                                fill: "none"
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/ProcessIllustration.tsx",
                                lineNumber: 64,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                "data-tree-active": isActive ? "true" : "false",
                                className: "process-tree-fill",
                                style: {
                                    opacity: isActive ? 1 : 0
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: "0",
                                        y1: "0",
                                        x2: "0",
                                        y2: "-17",
                                        stroke: "#C4A15C",
                                        strokeWidth: "2",
                                        strokeLinecap: "round"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/ProcessIllustration.tsx",
                                        lineNumber: 79,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: CYPRESS_BODY_PATH,
                                        fill: "#C4A15C"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/ProcessIllustration.tsx",
                                        lineNumber: 88,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/ProcessIllustration.tsx",
                                lineNumber: 74,
                                columnNumber: 15
                            }, this)
                        ]
                    }, index, true, {
                        fileName: "[project]/src/components/sections/ProcessIllustration.tsx",
                        lineNumber: 50,
                        columnNumber: 13
                    }, this);
                })
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/sections/ProcessIllustration.tsx",
            lineNumber: 27,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/sections/ProcessIllustration.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
_c = ProcessIllustration;
var _c;
__turbopack_context__.k.register(_c, "ProcessIllustration");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/sections/RenovationJourney.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RenovationJourney",
    ()=>RenovationJourney
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_sans_c211f59$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[next]/internal/font/google/instrument_sans_c211f59.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/services.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$ProcessIllustration$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/sections/ProcessIllustration.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
// Pinned horizontal scroll needs a wide and reasonably tall screen.
const PIN_QUERY = "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";
function RenovationJourney() {
    _s();
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [activeIndex, setActiveIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const total = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["JOURNEY_STEPS"].length;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RenovationJourney.useEffect": ()=>{
            const section = sectionRef.current;
            if (!section) return;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
            const mm = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].matchMedia();
            const find = {
                "RenovationJourney.useEffect.find": (selector)=>section.querySelector(selector)
            }["RenovationJourney.useEffect.find"];
            mm.add(PIN_QUERY, {
                "RenovationJourney.useEffect": ()=>{
                    const stage = find("[data-stage]");
                    const track = find("[data-track]");
                    const bar = find("[data-progress]");
                    if (!stage || !track || !bar) return;
                    const cards = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].utils.toArray("[data-card]", track);
                    if (cards.length < 2) return;
                    section.dataset.pinned = "true"; // switch the CSS before measuring
                    // Distance that brings the last card to where the first one started.
                    const distance = {
                        "RenovationJourney.useEffect.distance": ()=>cards[cards.length - 1].offsetLeft - cards[0].offsetLeft
                    }["RenovationJourney.useEffect.distance"];
                    const timeline = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].timeline({
                        defaults: {
                            ease: "none",
                            duration: 1
                        },
                        scrollTrigger: {
                            trigger: stage,
                            start: "top 64px",
                            end: "bottom bottom",
                            scrub: 0.8,
                            invalidateOnRefresh: true
                        },
                        // Follows the smoothed movement, so highlight and position stay in step.
                        onUpdate () {
                            setActiveIndex(Math.round(this.progress() * (cards.length - 1)));
                        }
                    });
                    timeline.to(track, {
                        x: {
                            "RenovationJourney.useEffect": ()=>-distance()
                        }["RenovationJourney.useEffect"]
                    }, 0);
                    timeline.fromTo(bar, {
                        scaleX: 1 / cards.length
                    }, {
                        scaleX: 1
                    }, 0);
                    return ({
                        "RenovationJourney.useEffect": ()=>{
                            delete section.dataset.pinned;
                            setActiveIndex(0);
                        }
                    })["RenovationJourney.useEffect"];
                }
            }["RenovationJourney.useEffect"]);
            return ({
                "RenovationJourney.useEffect": ()=>mm.revert()
            })["RenovationJourney.useEffect"];
        }
    }["RenovationJourney.useEffect"], []);
    return(// No overflow-hidden on this section or its parents: the stage is sticky.
    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        id: "our-process",
        "aria-labelledby": "process-heading",
        className: `${__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$instrument_sans_c211f59$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].className} group/journey bg-white text-black`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            "data-stage": true,
            style: {
                "--steps": total
            },
            className: "relative group-data-[pinned=true]/journey:h-[calc(100vh+(var(--steps)-1)*70vh)]",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col py-20 group-data-[pinned=true]/journey:sticky group-data-[pinned=true]/journey:top-16 group-data-[pinned=true]/journey:h-[calc(100vh-4rem)] group-data-[pinned=true]/journey:overflow-hidden group-data-[pinned=true]/journey:py-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "flex flex-col gap-8 px-6 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-[5.27vw]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mb-4 text-base font-semibold",
                                        children: "Our process"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                                        lineNumber: 85,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        id: "process-heading",
                                        className: "max-w-[18ch] text-[clamp(2.25rem,3.7vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.035em]",
                                        children: [
                                            "Your villa transformation, ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[#B3B3B3]",
                                                children: "step by step."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                                                lineNumber: 87,
                                                columnNumber: 44
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                                        lineNumber: 86,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                                lineNumber: 84,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex w-full justify-center lg:w-[min(34%,420px)] lg:shrink-0 lg:justify-end",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$ProcessIllustration$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProcessIllustration"], {
                                    activeStep: activeIndex
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                                    lineNumber: 91,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                                lineNumber: 90,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                        lineNumber: 83,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-12 min-h-0 group-data-[pinned=true]/journey:mt-8 group-data-[pinned=true]/journey:flex-1",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                            "data-track": true,
                            role: "list",
                            className: "flex flex-col gap-4 px-6 sm:px-10 lg:px-[5.27vw] group-data-[pinned=true]/journey:h-full group-data-[pinned=true]/journey:w-max group-data-[pinned=true]/journey:flex-row group-data-[pinned=true]/journey:gap-8 lg:group-data-[pinned=true]/journey:px-[27vw] group-data-[pinned=true]/journey:will-change-transform",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["JOURNEY_STEPS"].map((step, index)=>{
                                const isActive = index === activeIndex;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    "data-card": true,
                                    "aria-current": isActive ? "step" : undefined,
                                    className: "flex flex-col justify-between gap-10 group-data-[pinned=true]/journey:gap-3 bg-[#F3F3F1] p-8 text-black transition-[background-color,color,scale] duration-500 group-data-[pinned=true]/journey:w-[46vw] group-data-[pinned=true]/journey:shrink-0 group-data-[pinned=true]/journey:scale-[0.94] group-data-[pinned=true]/journey:p-7 group-data-[pinned=true]/journey:aria-[current=step]:scale-100 group-data-[pinned=true]/journey:aria-[current=step]:bg-[#171918] group-data-[pinned=true]/journey:aria-[current=step]:text-white",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "aria-hidden": "true",
                                            className: "text-[clamp(4rem,9vw,10.5rem)] font-medium leading-[0.8] tracking-[-0.06em] tabular-nums opacity-20 group-data-[pinned=true]/journey:text-[min(9vw,13vh)]",
                                            children: step.number
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                                            lineNumber: 111,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-[clamp(1.75rem,2.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.03em]",
                                                    children: step.title
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                                                    lineNumber: 115,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mt-4 max-w-xl text-base leading-relaxed opacity-70 lg:text-lg",
                                                    children: step.description
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                                                    lineNumber: 118,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                                            lineNumber: 114,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, step.number, true, {
                                    fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                                    lineNumber: 105,
                                    columnNumber: 19
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                            lineNumber: 97,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                        lineNumber: 96,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": "true",
                        className: "mt-8 hidden items-center gap-6 px-[5.27vw] group-data-[pinned=true]/journey:flex",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-px flex-1 bg-[#E2E2E0]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "data-progress": true,
                                    className: "block h-full origin-left bg-black"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                                    lineNumber: 130,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                                lineNumber: 129,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-base font-medium tabular-nums",
                                children: [
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["JOURNEY_STEPS"][activeIndex]?.number,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#B3B3B3]",
                                        children: [
                                            " / ",
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$services$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["JOURNEY_STEPS"][total - 1]?.number
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                                        lineNumber: 134,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                                lineNumber: 132,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                        lineNumber: 128,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/RenovationJourney.tsx",
                lineNumber: 81,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/sections/RenovationJourney.tsx",
            lineNumber: 76,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/sections/RenovationJourney.tsx",
        lineNumber: 70,
        columnNumber: 5
    }, this));
}
_s(RenovationJourney, "a+N9zwG9mnAoFNd1qO7yFhuvUIM=");
_c = RenovationJourney;
var _c;
__turbopack_context__.k.register(_c, "RenovationJourney");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/Accordion.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Accordion",
    ()=>Accordion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function Accordion({ items, defaultOpenId }) {
    _s();
    const [openId, setOpenId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultOpenId ?? null);
    const baseId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const toggleItem = (id)=>{
        setOpenId((prev)=>prev === id ? null : id);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "border-t border-[#E4DED4]",
        children: items.map((item, index)=>{
            const isOpen = openId === item.id;
            const triggerId = `${baseId}-trigger-${item.id}`;
            const panelId = `${baseId}-panel-${item.id}`;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b border-[#E4DED4]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            id: triggerId,
                            "aria-expanded": isOpen,
                            "aria-controls": panelId,
                            onClick: ()=>toggleItem(item.id),
                            className: "group flex w-full min-h-[56px] items-start justify-between gap-4 py-5 text-left transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4A15C] cursor-pointer sm:py-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "flex items-baseline gap-3.5 pr-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-sans text-xs font-semibold tabular-nums tracking-[0.16em] text-[#8A6B32]",
                                            children: String(index + 1).padStart(2, "0")
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/Accordion.tsx",
                                            lineNumber: 38,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-serif text-xl font-normal leading-snug text-[#252522] transition-colors duration-200 group-hover:text-[#AA8847] sm:text-2xl",
                                            children: item.question
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/Accordion.tsx",
                                            lineNumber: 41,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ui/Accordion.tsx",
                                    lineNumber: 37,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true",
                                    className: `relative mt-1.5 h-4 w-4 shrink-0 text-[#8A6B32] transition-transform duration-200 ${isOpen ? "rotate-45" : "rotate-0"}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-current"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/Accordion.tsx",
                                            lineNumber: 50,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 bg-current"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/Accordion.tsx",
                                            lineNumber: 51,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ui/Accordion.tsx",
                                    lineNumber: 45,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/Accordion.tsx",
                            lineNumber: 29,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Accordion.tsx",
                        lineNumber: 28,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        id: panelId,
                        role: "region",
                        "aria-labelledby": triggerId,
                        "data-open": isOpen ? "true" : "false",
                        inert: !isOpen || undefined,
                        className: "faq-panel",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "overflow-hidden",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "pb-6 pl-0 text-[15px] leading-[1.75] text-[#5B5852] sm:pl-8 sm:pb-7",
                                "aria-hidden": !isOpen,
                                children: [
                                    item.paragraphs.map((paragraph, pIdx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: pIdx > 0 ? "mt-3" : "",
                                            children: paragraph
                                        }, pIdx, false, {
                                            fileName: "[project]/src/components/ui/Accordion.tsx",
                                            lineNumber: 70,
                                            columnNumber: 21
                                        }, this)),
                                    item.bullets && item.bullets.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "mt-3.5 space-y-2 border-l border-[#C4A15C]/65 pl-4",
                                        children: item.bullets.map((bullet, bIdx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "text-[#252522]",
                                                children: bullet
                                            }, bIdx, false, {
                                                fileName: "[project]/src/components/ui/Accordion.tsx",
                                                lineNumber: 78,
                                                columnNumber: 25
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/Accordion.tsx",
                                        lineNumber: 76,
                                        columnNumber: 21
                                    }, this) : null,
                                    item.closing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-3.5",
                                        children: item.closing
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/Accordion.tsx",
                                        lineNumber: 86,
                                        columnNumber: 21
                                    }, this) : null,
                                    item.note ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-3.5 border border-[#E4DED4] bg-[#EEE8DE]/80 px-4 py-3 text-sm font-medium text-[#252522]",
                                        children: item.note
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/Accordion.tsx",
                                        lineNumber: 90,
                                        columnNumber: 21
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ui/Accordion.tsx",
                                lineNumber: 65,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/Accordion.tsx",
                            lineNumber: 64,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Accordion.tsx",
                        lineNumber: 56,
                        columnNumber: 13
                    }, this)
                ]
            }, item.id, true, {
                fileName: "[project]/src/components/ui/Accordion.tsx",
                lineNumber: 27,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Accordion.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_s(Accordion, "r8kx+tScKW0hnG3aR54gMsP28ac=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c = Accordion;
var _c;
__turbopack_context__.k.register(_c, "Accordion");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/Button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const VARIANT_CLASSES = {
    primary: "bg-[#C4A15C] text-[#252522] hover:bg-[#AA8847] focus-visible:outline-[#252522]",
    "outline-dark": "border border-[#252522]/30 bg-transparent text-[#252522] hover:border-[#AA8847] hover:bg-[#EEE8DE]/70 focus-visible:outline-[#252522]",
    secondary: "bg-[#252522] text-[#F8F6F1] hover:bg-[#AA8847] hover:text-[#252522] focus-visible:outline-[#252522]"
};
function Button({ children, variant = "primary", className = "", ...rest }) {
    const baseClasses = "group inline-flex min-h-[48px] items-center justify-center gap-3 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed";
    const combined = `${baseClasses} ${VARIANT_CLASSES[variant]} ${className}`;
    if ("href" in rest && rest.href !== undefined) {
        const { href, ...anchorProps } = rest;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
            href: href,
            className: combined,
            ...anchorProps,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Button.tsx",
            lineNumber: 41,
            columnNumber: 7
        }, this);
    }
    const buttonProps = rest;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: buttonProps.type ?? "button",
        className: combined,
        ...buttonProps,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Button.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, this);
}
_c = Button;
var _c;
__turbopack_context__.k.register(_c, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/Container.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Container",
    ()=>Container
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function Container({ children, className = "" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Container.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
_c = Container;
var _c;
__turbopack_context__.k.register(_c, "Container");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/campaignConfig.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const COMPANY_INFO = {
    name: "Richman Interiors",
    legalDisplayName: "RichMan Interiors",
    website: "https://richmaninterior.ae",
    email: "info@richmaninterior.ae",
    phoneDisplay: "+971 52 193 4887",
    phoneHref: "tel:+971521934887",
    whatsappNumber: "971521934887",
    whatsappBaseUrl: "https://wa.me/971521934887",
    address: "The Tower Plaza Hotel - Office 2004 & 2003A, Sheikh Zayed Rd - Trade Center First, Dubai, United Arab Emirates",
    city: "Dubai",
    country: "AE",
    socials: {
        instagram: "https://www.instagram.com/richmaninteriorsuae/",
        facebook: "https://www.facebook.com/richmaninterior/",
        youtube: "https://www.youtube.com/@RichmanInterior"
    }
};
const CAMPAIGN_CONFIG = {
    leadEndpoint: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_LEAD_API_URL || "/api/leads",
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/communities.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ALL_DUBAI_COMMUNITY_GROUPS",
    ()=>ALL_DUBAI_COMMUNITY_GROUPS,
    "COMMUNITIES_SECTION_COPY",
    ()=>COMMUNITIES_SECTION_COPY,
    "EXPECTED_BUDGET_OPTIONS",
    ()=>EXPECTED_BUDGET_OPTIONS,
    "FEATURED_COMMUNITIES",
    ()=>FEATURED_COMMUNITIES,
    "PROJECT_TIMELINE_OPTIONS",
    ()=>PROJECT_TIMELINE_OPTIONS,
    "PROPERTY_TYPE_OPTIONS",
    ()=>PROPERTY_TYPE_OPTIONS,
    "RENOVATION_SCOPE_OPTIONS",
    ()=>RENOVATION_SCOPE_OPTIONS
]);
const COMMUNITIES_SECTION_COPY = {
    heading: "SERVING DUBAI'S MOST PRESTIGIOUS VILLA COMMUNITIES.",
    description: "Whether your villa is in a peaceful family community or one of Dubai's most exclusive residential destinations, Richman Interiors welcomes renovation enquiries across Dubai."
};
const FEATURED_COMMUNITIES = [
    "Jumeirah Park",
    "Arabian Ranches",
    "The Meadows",
    "The Lakes",
    "The Springs",
    "Jumeirah Islands",
    "Dubai Hills Estate",
    "Palm Jumeirah",
    "Emirates Hills"
];
const ALL_DUBAI_COMMUNITY_GROUPS = [
    {
        category: "Featured Communities",
        communities: [
            "Dubai Hills Estate",
            "Arabian Ranches",
            "Jumeirah Park",
            "The Meadows",
            "The Lakes",
            "The Springs",
            "Jumeirah Islands",
            "Palm Jumeirah",
            "Emirates Hills"
        ]
    },
    {
        category: "Premium & Waterfront",
        communities: [
            "Jumeirah Bay Island",
            "Pearl Jumeirah",
            "Al Barari",
            "District One (MBR City)"
        ]
    },
    {
        category: "Emaar Communities",
        communities: [
            "Arabian Ranches 1, 2 & 3",
            "The Valley",
            "The Oasis"
        ]
    },
    {
        category: "Golf & Lifestyle Communities",
        communities: [
            "Jumeirah Golf Estates",
            "Victory Heights",
            "DAMAC Hills",
            "DAMAC Hills 2",
            "Sobha Hartland"
        ]
    },
    {
        category: "Family Communities",
        communities: [
            "Mudon",
            "Villanova",
            "Tilal Al Ghaf",
            "Town Square",
            "Al Furjan",
            "Jumeirah Village Circle (JVC)",
            "Jumeirah Village Triangle (JVT)",
            "Motor City",
            "The Sustainable City",
            "Living Legends",
            "Serena"
        ]
    },
    {
        category: "Established Neighbourhoods",
        communities: [
            "Jumeirah 1, 2 & 3",
            "Umm Suqeim",
            "Al Safa",
            "Al Wasl",
            "Al Sufouh",
            "Al Barsha",
            "Mirdif",
            "Nad Al Sheba",
            "Al Mizhar",
            "Al Khawaneej"
        ]
    }
];
const PROPERTY_TYPE_OPTIONS = [
    {
        value: "4BR",
        label: "4BR",
        featured: true
    },
    {
        value: "5BR",
        label: "5BR",
        featured: false
    },
    {
        value: "6BR",
        label: "6BR",
        featured: false
    },
    {
        value: "Other",
        label: "Other",
        featured: false
    }
];
const RENOVATION_SCOPE_OPTIONS = [
    {
        value: "Full Villa",
        label: "Full Villa"
    },
    {
        value: "Partial Renovation",
        label: "Partial Renovation"
    }
];
const EXPECTED_BUDGET_OPTIONS = [
    "From AED 150,000 (Interior refresh)",
    "AED 300,000 – 600,000 (Full interior renovation)",
    "AED 600,000+ (Luxury or full-scope renovation)"
];
const PROJECT_TIMELINE_OPTIONS = [
    "Within 1 month",
    "1–3 months",
    "3–6 months",
    "Exploring"
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/services.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BUDGET_SECTION_COPY",
    ()=>BUDGET_SECTION_COPY,
    "JOURNEY_STEPS",
    ()=>JOURNEY_STEPS,
    "RENOVATION_SERVICES",
    ()=>RENOVATION_SERVICES
]);
const RENOVATION_SERVICES = [
    {
        number: "01",
        title: "Luxury Living & Dining",
        description: "Sophisticated layouts, statement lighting, feature walls and elegant finishes.",
        image: "/images/service-living-dining.jpg",
        imageAlt: "Renovated luxury villa living and dining room with bespoke architectural finishes and statement lighting",
        imageWidth: 1400,
        imageHeight: 933
    },
    {
        number: "02",
        title: "Designer Kitchen",
        description: "Bespoke cabinetry, premium countertops and beautifully integrated functionality.",
        image: "/images/service-kitchen.jpg",
        imageAlt: "Custom designer villa kitchen featuring bespoke cabinetry and natural marble countertops",
        imageWidth: 1200,
        imageHeight: 900
    },
    {
        number: "03",
        title: "Master & Guest Bedrooms",
        description: "Personalised bedroom concepts, wardrobes and refined detailing.",
        image: "/images/service-bedroom.jpg",
        imageAlt: "Master bedroom suite layered with warm walnut timber, tailored upholstery and soft architectural lighting",
        imageWidth: 1000,
        imageHeight: 1250
    },
    {
        number: "04",
        title: "Luxury Bathrooms",
        description: "Premium surfaces, contemporary fixtures and spa-inspired finishes.",
        image: "/images/service-bathroom.jpg",
        imageAlt: "Renovated spa-inspired villa bathroom with natural stone surfaces and contemporary fixtures",
        imageWidth: 1000,
        imageHeight: 1250
    },
    {
        number: "05",
        title: "Custom Joinery & Storage",
        description: "Tailor-made wardrobes, cabinetry and functional storage solutions.",
        image: "/images/service-joinery.jpg",
        imageAlt: "Bespoke architectural joinery and custom cabinetry crafted and installed inside a Dubai villa",
        imageWidth: 1000,
        imageHeight: 1250
    },
    {
        number: "06",
        title: "Flooring, Lighting & Finishing",
        description: "Complete finishing details that bring the entire villa together.",
        image: "/images/service-finishing.jpg",
        imageAlt: "Refined villa flooring, recessed ceiling lighting and curated architectural finishing details",
        imageWidth: 1400,
        imageHeight: 933
    }
];
const JOURNEY_STEPS = [
    {
        number: "01",
        title: "Consultation & Villa Assessment",
        description: "We understand your requirements, property layout, lifestyle and renovation vision."
    },
    {
        number: "02",
        title: "Concept & 3D Design",
        description: "Explore proposed layouts, design concepts, materials and visualisations."
    },
    {
        number: "03",
        title: "Customised Proposal",
        description: "Receive a detailed proposal based on your villa's scope, specifications and preferences."
    },
    {
        number: "04",
        title: "Renovation & Execution",
        description: "Move from approved design to coordinated renovation and finishing."
    },
    {
        number: "05",
        title: "Final Handover",
        description: "Enjoy your transformed home, subject to agreed scope and handover standards."
    }
];
const BUDGET_SECTION_COPY = {
    heading: "UNDERSTANDING YOUR VILLA RENOVATION INVESTMENT",
    question: "How much does a full 4-bedroom villa renovation cost in Dubai?",
    answerIntro: "It depends on the scope, the finishes you choose and the condition of the villa. As a guide:",
    tiers: [
        {
            id: "interior-refresh",
            title: "Interior refresh",
            scopeSummary: "Painting, lighting, flooring, minor joinery",
            priceRange: "from AED 150,000."
        },
        {
            id: "full-interior",
            title: "Full interior renovation",
            scopeSummary: "Kitchen, bathrooms, flooring, joinery, ceilings, lighting",
            priceRange: "AED 300,000 – 600,000."
        },
        {
            id: "luxury-full-scope",
            title: "Luxury or full-scope renovation",
            scopeSummary: "Layout changes, MEP upgrades, premium materials, external areas",
            priceRange: "AED 600,000+."
        }
    ],
    closing: "After a free site visit, you get a detailed, itemised proposal, so you know exactly where every dirham goes."
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/analytics.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const UTM_STORAGE_KEY = "richman_villa_utm_attribution";
function captureCampaignAttribution() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const params = new URLSearchParams(window.location.search);
    const fromUrl = {};
    const utmKeys = [
        "utm_source",
        "utm_medium",
        "utm_campaign",
        "utm_content"
    ];
    let hasNewParams = false;
    for (const key of utmKeys){
        const val = params.get(key);
        if (val) {
            fromUrl[key] = val;
            hasNewParams = true;
        }
    }
    if (hasNewParams) {
        const attribution = {
            ...fromUrl,
            landingPageUrl: window.location.href
        };
        try {
            window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(attribution));
        } catch  {
        // Ignore storage failures in restricted browsing modes
        }
        return attribution;
    }
    try {
        const stored = window.sessionStorage.getItem(UTM_STORAGE_KEY);
        if (stored) {
            const parsed = JSON.parse(stored);
            return {
                ...parsed,
                landingPageUrl: parsed.landingPageUrl || window.location.href
            };
        }
    } catch  {
    // Ignore storage read errors
    }
    return {
        landingPageUrl: window.location.href
    };
}
function trackCTAClick(ctaName, location) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    window.gtag?.("event", "cta_click", {
        cta_name: ctaName,
        cta_location: location
    });
    window.fbq?.("trackCustom", "CTAClick", {
        cta_name: ctaName,
        cta_location: location
    });
}
function trackWhatsAppClick(location) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    window.gtag?.("event", "whatsapp_click", {
        contact_channel: "whatsapp",
        click_location: location
    });
    window.fbq?.("track", "Contact", {
        contact_channel: "whatsapp",
        click_location: location
    });
}
function trackLeadSubmission(lead) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const eventPayload = {
        villa_location: lead.villaLocation,
        property_type: lead.propertyType,
        renovation_scope: lead.renovationScope,
        expected_budget: lead.expectedBudget,
        project_timeline: lead.projectTimeline,
        utm_source: lead.attribution?.utm_source,
        utm_medium: lead.attribution?.utm_medium,
        utm_campaign: lead.attribution?.utm_campaign
    };
    // GA4 conversion event (never logs PII like name or phone number)
    window.gtag?.("event", "generate_lead", eventPayload);
    // Google Ads conversion event when configured
    const googleAdsConversionId = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID;
    const googleAdsConversionLabel = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;
    if (googleAdsConversionId && googleAdsConversionLabel) {
        window.gtag?.("event", "conversion", {
            send_to: `${googleAdsConversionId}/${googleAdsConversionLabel}`
        });
    }
    // Meta Pixel Lead event
    window.fbq?.("track", "Lead", eventPayload);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/validation.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "STEP_ONE_FIELDS",
    ()=>STEP_ONE_FIELDS,
    "STEP_TWO_FIELDS",
    ()=>STEP_TWO_FIELDS,
    "normalizePhoneNumber",
    ()=>normalizePhoneNumber,
    "sanitizeText",
    ()=>sanitizeText,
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
    "phoneNumber",
    "villaLocation"
];
const STEP_TWO_FIELDS = [
    "propertyType",
    "renovationScope",
    "expectedBudget",
    "projectTimeline"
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__1r9t6go9jw7cw._.js.map