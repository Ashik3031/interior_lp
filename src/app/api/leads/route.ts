import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { sendLeadEmails } from "@/lib/mailer";
import {
  CHAT_BASIC_FIELDS,
  STEP_ONE_FIELDS,
  normalizePhoneNumber,
  sanitizeText,
  validateLeadField,
  validateLeadFields,
  validateLeadForm,
  type LeadStatus,
  type VillaLead,
} from "@/lib/validation";

type IncomingPayload = Partial<VillaLead> & {
  _hp?: string;
};

type StoredLeadRecord = VillaLead & {
  leadId: string;
  status: LeadStatus;
  updatedAt: string;
};

const globalStore = globalThis as typeof globalThis & {
  __richmanVillaLeads?: Map<string, StoredLeadRecord>;
};

function getLeadStore(): Map<string, StoredLeadRecord> {
  if (!globalStore.__richmanVillaLeads) {
    globalStore.__richmanVillaLeads = new Map<string, StoredLeadRecord>();
  }
  return globalStore.__richmanVillaLeads;
}

async function upsertLeadRequest(
  request: Request,
  defaultStatus: LeadStatus
): Promise<NextResponse> {
  let body: IncomingPayload;
  try {
    body = (await request.json()) as IncomingPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot anti-spam check
  if (typeof body._hp === "string" && body._hp.trim().length > 0) {
    return NextResponse.json({ ok: true, persistedToCrm: false });
  }

  const targetStatus: LeadStatus =
    body.status === "pending" ? "pending" : defaultStatus;

  const formValues = {
    fullName: sanitizeText(body.fullName ?? ""),
    email: sanitizeText(body.email ?? "").toLowerCase(),
    phoneNumber: normalizePhoneNumber(body.phoneNumber ?? ""),
    villaLocation: sanitizeText(body.villaLocation ?? ""),
    propertyType: sanitizeText(body.propertyType ?? ""),
    renovationScope: sanitizeText(body.renovationScope ?? ""),
    expectedBudget: sanitizeText(body.expectedBudget ?? ""),
    projectTimeline: sanitizeText(body.projectTimeline ?? ""),
    honeypot: "",
  };

  const isFastChatLead = sanitizeText(body.source ?? "") === "ai-chat-widget";

  const errors =
    targetStatus === "pending"
      ? validateLeadFields(formValues, STEP_ONE_FIELDS)
      : isFastChatLead
        ? {
          ...validateLeadFields(formValues, CHAT_BASIC_FIELDS),
          ...(formValues.email
            ? (() => {
              const emailError = validateLeadField("email", formValues.email);
              return emailError ? { email: emailError } : {};
            })()
            : {}),
        }
        : validateLeadForm(formValues);

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        error:
          targetStatus === "pending"
            ? "Please complete your name, email address, phone number, and villa location."
            : isFastChatLead
              ? "Please enter your name and WhatsApp / phone number."
              : "Please check your submitted details and complete all required fields.",
        fieldErrors: errors,
      },
      { status: 422 }
    );
  }

  const store = getLeadStore();
  const requestedId = sanitizeText(body.leadId ?? "");
  const existing = requestedId ? store.get(requestedId) : undefined;
  const leadId = requestedId || randomUUID();
  const nowIso = new Date().toISOString();

  const record: StoredLeadRecord = {
    leadId,
    status: targetStatus,
    fullName: formValues.fullName,
    email: formValues.email,
    phoneNumber: formValues.phoneNumber,
    villaLocation:
      formValues.villaLocation ||
      existing?.villaLocation ||
      (isFastChatLead ? "Dubai Villa" : ""),
    propertyType:
      formValues.propertyType ||
      existing?.propertyType ||
      (isFastChatLead ? "Villa" : ""),
    renovationScope:
      formValues.renovationScope ||
      existing?.renovationScope ||
      (isFastChatLead ? "Full Villa" : ""),
    expectedBudget:
      formValues.expectedBudget ||
      existing?.expectedBudget ||
      (isFastChatLead ? "To be discussed on WhatsApp" : ""),
    projectTimeline:
      formValues.projectTimeline ||
      existing?.projectTimeline ||
      (isFastChatLead ? "To be discussed" : ""),
    source: sanitizeText(
      body.source ?? existing?.source ?? "dubai-villa-landing-page"
    ),
    submittedAt: existing?.submittedAt || body.submittedAt || nowIso,
    updatedAt: nowIso,
    attribution: body.attribution ?? existing?.attribution,
  };

  store.set(leadId, record);

  let emailSent = false;
  if (targetStatus === "submitted") {
    try {
      const mailResult = await sendLeadEmails(record);
      emailSent = mailResult.sent;
      if (!mailResult.sent) {
        console.warn("[leads] SMTP not configured; skipping email notifications.");
      }
    } catch (error) {
      const code =
        error && typeof error === "object" && "code" in error
          ? String(error.code)
          : "SMTP_ERROR";
      console.error(`[leads] Email notification failed (${code}).`);
      return NextResponse.json(
        { error: "Unable to send your consultation confirmation email right now." },
        { status: 502 }
      );
    }
  }

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: existing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          { error: "Unable to forward enquiry to CRM at this moment." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        leadId,
        status: record.status,
        persistedToCrm: true,
        emailSent,
        submittedAt: record.submittedAt,
        updatedAt: record.updatedAt,
      });
    } catch {
      return NextResponse.json(
        { error: "CRM connection error while submitting your enquiry." },
        { status: 502 }
      );
    }
  }

  // No external CRM webhook configured yet — respond honestly without claiming CRM storage
  return NextResponse.json({
    ok: true,
    leadId,
    status: record.status,
    persistedToCrm: false,
    emailSent,
    submittedAt: record.submittedAt,
    updatedAt: record.updatedAt,
  });
}

export async function POST(request: Request) {
  return upsertLeadRequest(request, "submitted");
}

export async function PATCH(request: Request) {
  return upsertLeadRequest(request, "submitted");
}
