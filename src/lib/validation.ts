export type CampaignAttribution = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  landingPageUrl?: string;
};

export type LeadStatus = "pending" | "submitted";

export type VillaLead = {
  leadId?: string;
  status?: LeadStatus;
  fullName: string;
  email: string;
  phoneNumber: string;
  villaLocation: string;
  propertyType: string;
  renovationScope: string;
  expectedBudget: string;
  projectTimeline: string;
  source: string;
  submittedAt: string;
  updatedAt?: string;
  attribution?: CampaignAttribution;
};

export type LeadFormValues = {
  fullName: string;
  email: string;
  phoneNumber: string;
  villaLocation: string;
  propertyType: string;
  renovationScope: string;
  expectedBudget: string;
  projectTimeline: string;
  honeypot: string;
};

export type LeadFieldName = keyof Omit<LeadFormValues, "honeypot">;

export type LeadFormErrors = Partial<Record<LeadFieldName, string>>;

export const STEP_ONE_FIELDS: LeadFieldName[] = [
  "fullName",
  "email",
  "phoneNumber",
  "villaLocation",
];

export const STEP_TWO_FIELDS: LeadFieldName[] = [
  "propertyType",
  "renovationScope",
  "expectedBudget",
  "projectTimeline",
];

export const CHAT_BASIC_FIELDS: LeadFieldName[] = [
  "fullName",
  "phoneNumber",
];

export function normalizePhoneNumber(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";

  let cleaned = trimmed.replace(
    /[\s().\-\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]+/g,
    ""
  );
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

export function validatePhoneNumber(raw: string): string | null {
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

export function validateEmail(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) {
    return "Please enter your email address.";
  }
  if (trimmed.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
    return "Please enter a valid email address.";
  }
  return null;
}

export function validateLeadField(
  field: LeadFieldName,
  value: string
): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case "fullName": {
      if (!trimmed) return "Please enter your full name.";
      if (trimmed.length < 2) return "Full name must be at least 2 characters.";
      if (trimmed.length > 100) return "Full name must be under 100 characters.";
      return undefined;
    }
    case "email": {
      return validateEmail(trimmed) ?? undefined;
    }
    case "phoneNumber": {
      return validatePhoneNumber(trimmed) ?? undefined;
    }
    case "villaLocation": {
      if (!trimmed) return "Please select your Dubai villa community.";
      return undefined;
    }
    case "propertyType": {
      if (!trimmed) return "Please select your villa bedroom count.";
      return undefined;
    }
    case "renovationScope": {
      if (!trimmed) return "Please select your renovation scope.";
      return undefined;
    }
    case "expectedBudget": {
      if (!trimmed) return "Please select an expected budget range.";
      return undefined;
    }
    case "projectTimeline": {
      if (!trimmed) return "Please select your preferred project timeline.";
      return undefined;
    }
  }
}

export function validateLeadFields(
  values: LeadFormValues,
  fields: LeadFieldName[]
): LeadFormErrors {
  const errors: LeadFormErrors = {};
  for (const field of fields) {
    const error = validateLeadField(field, values[field]);
    if (error) {
      errors[field] = error;
    }
  }
  return errors;
}

export function validateLeadForm(values: LeadFormValues): LeadFormErrors {
  return validateLeadFields(values, [...STEP_ONE_FIELDS, ...STEP_TWO_FIELDS]);
}

export function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, "").trim();
}
