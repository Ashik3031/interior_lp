module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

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
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/app/api/leads/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PATCH",
    ()=>PATCH,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/validation.ts [app-route] (ecmascript)");
;
;
;
const globalStore = globalThis;
function getLeadStore() {
    if (!globalStore.__richmanVillaLeads) {
        globalStore.__richmanVillaLeads = new Map();
    }
    return globalStore.__richmanVillaLeads;
}
async function upsertLeadRequest(request, defaultStatus) {
    let body;
    try {
        body = await request.json();
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Invalid request payload."
        }, {
            status: 400
        });
    }
    // Honeypot anti-spam check
    if (typeof body._hp === "string" && body._hp.trim().length > 0) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ok: true,
            persistedToCrm: false
        });
    }
    const targetStatus = body.status === "pending" ? "pending" : defaultStatus;
    const formValues = {
        fullName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sanitizeText"])(body.fullName ?? ""),
        email: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sanitizeText"])(body.email ?? "").toLowerCase(),
        phoneNumber: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizePhoneNumber"])(body.phoneNumber ?? ""),
        villaLocation: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sanitizeText"])(body.villaLocation ?? ""),
        propertyType: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sanitizeText"])(body.propertyType ?? ""),
        renovationScope: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sanitizeText"])(body.renovationScope ?? ""),
        expectedBudget: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sanitizeText"])(body.expectedBudget ?? ""),
        projectTimeline: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sanitizeText"])(body.projectTimeline ?? ""),
        honeypot: ""
    };
    const errors = targetStatus === "pending" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["validateLeadFields"])(formValues, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STEP_ONE_FIELDS"]) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["validateLeadForm"])(formValues);
    if (Object.keys(errors).length > 0) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: targetStatus === "pending" ? "Please complete your name, email address, phone number, and villa location." : "Please check your submitted details and complete all required fields.",
            fieldErrors: errors
        }, {
            status: 422
        });
    }
    const store = getLeadStore();
    const requestedId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sanitizeText"])(body.leadId ?? "");
    const existing = requestedId ? store.get(requestedId) : undefined;
    const leadId = requestedId || (0, __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["randomUUID"])();
    const nowIso = new Date().toISOString();
    const record = {
        leadId,
        status: targetStatus,
        fullName: formValues.fullName,
        email: formValues.email,
        phoneNumber: formValues.phoneNumber,
        villaLocation: formValues.villaLocation,
        propertyType: formValues.propertyType || existing?.propertyType || "",
        renovationScope: formValues.renovationScope || existing?.renovationScope || "",
        expectedBudget: formValues.expectedBudget || existing?.expectedBudget || "",
        projectTimeline: formValues.projectTimeline || existing?.projectTimeline || "",
        source: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sanitizeText"])(body.source ?? existing?.source ?? "dubai-villa-landing-page"),
        submittedAt: existing?.submittedAt || body.submittedAt || nowIso,
        updatedAt: nowIso,
        attribution: body.attribution ?? existing?.attribution
    };
    store.set(leadId, record);
    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
        try {
            const upstream = await fetch(webhookUrl, {
                method: existing ? "PATCH" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(record)
            });
            if (!upstream.ok) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: "Unable to forward enquiry to CRM at this moment."
                }, {
                    status: 502
                });
            }
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                ok: true,
                leadId,
                status: record.status,
                persistedToCrm: true,
                submittedAt: record.submittedAt,
                updatedAt: record.updatedAt
            });
        } catch  {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "CRM connection error while submitting your enquiry."
            }, {
                status: 502
            });
        }
    }
    // No external CRM webhook configured yet — respond honestly without claiming CRM storage
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        ok: true,
        leadId,
        status: record.status,
        persistedToCrm: false,
        submittedAt: record.submittedAt,
        updatedAt: record.updatedAt
    });
}
async function POST(request) {
    return upsertLeadRequest(request, "submitted");
}
async function PATCH(request) {
    return upsertLeadRequest(request, "submitted");
}
}),
"[project]/src/lib/validation.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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

//# sourceMappingURL=%5Broot-of-the-server%5D__1t2at1b8mdcv2._.js.map