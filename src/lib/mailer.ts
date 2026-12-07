import nodemailer, { type Transporter } from "nodemailer";
import { COMPANY_INFO } from "@/data/campaignConfig";
import type { VillaLead } from "@/lib/validation";

type MailerResult =
  | { sent: true; adminEmail: string }
  | { sent: false; reason: "smtp_not_configured" };

type CachedMailer = {
  configKey: string;
  transporter: Transporter;
};

const globalMailer = globalThis as typeof globalThis & {
  __richmanMailer?: CachedMailer;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT || "587");
  const secure = process.env.SMTP_SECURE === "true";
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const adminEmail =
    process.env.ADMIN_EMAIL?.trim() || user || COMPANY_INFO.email;

  if (!host || !user || !pass || Number.isNaN(port)) {
    return null;
  }

  return { host, port, secure, user, pass, adminEmail };
}

function getTransporter(config: NonNullable<ReturnType<typeof getSmtpConfig>>): Transporter {
  const configKey = `${config.host}:${config.port}:${config.secure}:${config.user}`;
  if (globalMailer.__richmanMailer?.configKey === configKey) {
    return globalMailer.__richmanMailer.transporter;
  }

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });

  globalMailer.__richmanMailer = { configKey, transporter };
  return transporter;
}

function buildAdminEmail(lead: VillaLead & { leadId: string }) {
  const rows: Array<[string, string]> = [
    ["Full Name", lead.fullName],
    ["Email Address", lead.email || "Not provided (quick WhatsApp chat)"],
    ["Phone Number", lead.phoneNumber],
    ["Villa Community", lead.villaLocation],
    ["Property Type", lead.propertyType],
    ["Renovation Scope", lead.renovationScope],
    ["Expected Budget", lead.expectedBudget],
    ["Project Timeline", lead.projectTimeline],
    ["Lead ID", lead.leadId],
    ["Source", lead.source || "dubai-villa-landing-page"],
    ["Submitted At", lead.submittedAt],
  ];

  if (lead.attribution?.utm_source) {
    rows.push(["UTM Source", lead.attribution.utm_source]);
  }
  if (lead.attribution?.utm_medium) {
    rows.push(["UTM Medium", lead.attribution.utm_medium]);
  }
  if (lead.attribution?.utm_campaign) {
    rows.push(["UTM Campaign", lead.attribution.utm_campaign]);
  }
  if (lead.attribution?.utm_content) {
    rows.push(["UTM Content", lead.attribution.utm_content]);
  }
  if (lead.attribution?.landingPageUrl) {
    rows.push(["Landing Page", lead.attribution.landingPageUrl]);
  }

  const htmlRows = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #D9D2C5;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#77746D;width:36%;vertical-align:top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #D9D2C5;font-size:14px;color:#20201E;vertical-align:top;">
            ${escapeHtml(val)}
          </td>
        </tr>`
    )
    .join("");

  const html = `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#F7F5F0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#20201E;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background-color:#FFFFFF;border:1px solid #D9D2C5;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="padding:28px 32px;background-color:#20201E;color:#F7F5F0;">
          <p style="margin:0;font-size:11px;font-weight:600;letter-spacing:0.22em;text-transform:uppercase;color:#B49A70;">
            Richman Interiors — Dubai
          </p>
          <h1 style="margin:8px 0 0;font-size:22px;font-weight:500;line-height:1.25;color:#FFFFFF;">
            New Villa Renovation Consultation Request
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 32px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
            ${htmlRows}
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`.trim();

  const text = [
    "NEW VILLA RENOVATION CONSULTATION REQUEST",
    "=========================================",
    ...rows.map(([label, val]) => `${label}: ${val}`),
  ].join("\n");

  return {
    subject: `New Villa Enquiry: ${safeHeaderValue(lead.fullName)} — ${safeHeaderValue(lead.villaLocation)}`,
    html,
    text,
  };
}

function buildClientEmail(lead: VillaLead) {
  const safeName = escapeHtml(lead.fullName);
  const summaryRows: Array<[string, string]> = [
    ["Villa Community", lead.villaLocation],
    ["Property Type", `${lead.propertyType} Villa`],
    ["Renovation Scope", lead.renovationScope],
    ["Expected Budget", lead.expectedBudget],
    ["Project Timeline", lead.projectTimeline],
  ];

  const htmlSummary = summaryRows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:9px 0;border-bottom:1px solid #D9D2C5;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#77746D;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:9px 0;border-bottom:1px solid #D9D2C5;font-size:14px;font-weight:500;color:#20201E;text-align:right;">
            ${escapeHtml(val)}
          </td>
        </tr>`
    )
    .join("");

  const html = `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#F7F5F0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#20201E;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background-color:#FFFFFF;border:1px solid #D9D2C5;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="padding:32px;background-color:#20201E;color:#F7F5F0;">
          <p style="margin:0;font-size:11px;font-weight:600;letter-spacing:0.22em;text-transform:uppercase;color:#B49A70;">
            Richman Interiors
          </p>
          <h1 style="margin:10px 0 0;font-size:24px;font-weight:500;line-height:1.25;color:#FFFFFF;">
            Thank You, ${safeName}.
          </h1>
          <p style="margin:10px 0 0;font-size:15px;line-height:1.6;color:#D9D2C5;">
            We have received your private villa renovation consultation request in Dubai.
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding:28px 32px;">
          <p style="margin:0 0 18px;font-size:15px;line-height:1.65;color:#77746D;">
            A dedicated Richman Interiors renovation advisor will contact you within 24 hours to understand your vision and arrange a complimentary site visit.
          </p>

          <div style="margin:20px 0;padding:18px 20px;background-color:#F7F5F0;border:1px solid #D9D2C5;border-radius:10px;">
            <p style="margin:0 0 10px;font-size:11px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:#B49A70;">
              Your Project Summary
            </p>
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
              ${htmlSummary}
            </table>
          </div>

          <p style="margin:20px 0 0;font-size:14px;line-height:1.65;color:#77746D;">
            Need to reach our Dubai studio directly? Reply to this email, call us on
            <a href="${escapeHtml(COMPANY_INFO.phoneHref)}" style="color:#20201E;font-weight:600;text-decoration:none;">${escapeHtml(COMPANY_INFO.phoneDisplay)}</a>,
            or message us on
            <a href="${escapeHtml(COMPANY_INFO.whatsappBaseUrl)}" style="color:#20201E;font-weight:600;text-decoration:underline;">WhatsApp</a>.
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding:18px 32px;border-top:1px solid #D9D2C5;background-color:#F7F5F0;font-size:12px;color:#77746D;">
          ${escapeHtml(COMPANY_INFO.legalDisplayName)} &middot; ${escapeHtml(COMPANY_INFO.address)}
        </td>
      </tr>
    </table>
  </body>
</html>`.trim();

  const text = [
    `Thank you, ${lead.fullName}.`,
    "",
    "We have received your private villa renovation consultation request with Richman Interiors Dubai.",
    "A dedicated renovation advisor will contact you within 24 hours to arrange your complimentary site assessment.",
    "",
    "Your Project Summary:",
    ...summaryRows.map(([label, val]) => `- ${label}: ${val}`),
    "",
    `Phone: ${COMPANY_INFO.phoneDisplay}`,
    `Email: ${COMPANY_INFO.email}`,
    `WhatsApp: ${COMPANY_INFO.whatsappBaseUrl}`,
  ].join("\n");

  return {
    subject: "Your Villa Renovation Consultation Request — Richman Interiors",
    html,
    text,
  };
}

export async function sendLeadEmails(
  lead: VillaLead & { leadId: string }
): Promise<MailerResult> {
  const config = getSmtpConfig();
  if (!config) {
    return { sent: false, reason: "smtp_not_configured" };
  }

  const transporter = getTransporter(config);
  const fromAddress = `"Richman Interiors" <${config.user}>`;

  const adminMail = buildAdminEmail(lead);
  const mailPromises = [
    transporter.sendMail({
      from: fromAddress,
      to: config.adminEmail,
      ...(lead.email ? { replyTo: lead.email } : {}),
      subject: adminMail.subject,
      html: adminMail.html,
      text: adminMail.text,
    }),
  ];

  if (lead.email) {
    const clientMail = buildClientEmail(lead);
    mailPromises.push(
      transporter.sendMail({
        from: fromAddress,
        to: lead.email,
        replyTo: config.adminEmail,
        subject: clientMail.subject,
        html: clientMail.html,
        text: clientMail.text,
      })
    );
  }

  await Promise.all(mailPromises);

  return { sent: true, adminEmail: config.adminEmail };
}
