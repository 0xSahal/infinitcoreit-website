import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Resend } from "resend";
import { audienceOptions, type ContactValues } from "@/lib/validations";
import { siteConfig } from "@/config/site";

type ContactPayload = Omit<ContactValues, "website">;

const LOGO_CID = "infinitcore-logo";

const colors = {
  navy: "#0b1533",
  accent: "#0b5cff",
  accentSoft: "#e8f0ff",
  bg: "#f3f5f9",
  surface: "#ffffff",
  text: "#0b1533",
  muted: "#5b657a",
  border: "#e2e6ef",
} as const;

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

function audienceLabel(value: ContactPayload["audience"]): string {
  return (
    audienceOptions.find((option) => option.value === value)?.label ?? value
  );
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatReceivedAt(): string {
  return new Date().toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  });
}

function getLogoAttachment() {
  try {
    const filepath = join(process.cwd(), "public", "images", "logo-full.png");
    const content = readFileSync(filepath).toString("base64");
    return {
      content,
      filename: "logo-full.png",
      contentId: LOGO_CID,
      contentType: "image/png",
    };
  } catch (error) {
    console.error("[contact] logo attachment unavailable:", error);
    return null;
  }
}

function detailRow(label: string, valueHtml: string, last = false): string {
  const border = last ? "0" : `1px solid ${colors.border}`;
  return `
    <tr>
      <td style="padding: 14px 0; border-bottom: ${border}; width: 32%; vertical-align: top; font-size: 13px; font-weight: 600; color: ${colors.muted}; text-transform: uppercase; letter-spacing: 0.04em;">
        ${label}
      </td>
      <td style="padding: 14px 0 14px 16px; border-bottom: ${border}; vertical-align: top; font-size: 15px; color: ${colors.text}; line-height: 1.45;">
        ${valueHtml}
      </td>
    </tr>
  `;
}

function emailShell({
  preheader,
  eyebrow,
  title,
  bodyHtml,
  footerNote,
}: {
  preheader: string;
  eyebrow: string;
  title: string;
  bodyHtml: string;
  footerNote: string;
}): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light" />
  <meta name="supported-color-schemes" content="light" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin: 0; padding: 0; background-color: ${colors.bg};">
  <div style="display: none; max-height: 0; overflow: hidden; opacity: 0; mso-hide: all;">
    ${escapeHtml(preheader)}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: ${colors.bg}; margin: 0; padding: 0;">
    <tr>
      <td align="center" style="padding: 32px 16px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 560px; width: 100%;">
          <tr>
            <td align="left" style="padding: 0 0 20px;">
              <a href="${siteConfig.url}" style="text-decoration: none;">
                <img
                  src="cid:${LOGO_CID}"
                  alt="${escapeHtml(siteConfig.name)}"
                  width="168"
                  style="display: block; width: 168px; max-width: 60%; height: auto; border: 0;"
                />
              </a>
            </td>
          </tr>
          <tr>
            <td style="background-color: ${colors.surface}; border: 1px solid ${colors.border}; border-radius: 16px; overflow: hidden;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="height: 4px; background-color: ${colors.accent}; font-size: 0; line-height: 0;">&nbsp;</td>
                </tr>
                <tr>
                  <td style="padding: 32px 28px 8px;">
                    <p style="margin: 0 0 8px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: ${colors.accent};">
                      ${escapeHtml(eyebrow)}
                    </p>
                    <h1 style="margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 24px; line-height: 1.25; font-weight: 700; color: ${colors.navy};">
                      ${escapeHtml(title)}
                    </h1>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 20px 28px 32px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;">
                    ${bodyHtml}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 24px 8px 0; text-align: center;">
              <p style="margin: 0 0 6px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 600; color: ${colors.navy};">
                ${escapeHtml(siteConfig.name)}
              </p>
              <p style="margin: 0 0 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 12px; color: ${colors.muted};">
                ${escapeHtml(siteConfig.tagline)}
              </p>
              <p style="margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; font-size: 12px; color: ${colors.muted}; line-height: 1.5;">
                ${footerNote}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

function buildAdminEmail(payload: ContactPayload) {
  const label = audienceLabel(payload.audience);
  const receivedAt = formatReceivedAt();
  const phone = payload.phone?.trim() || "Not provided";

  const text = [
    "New contact form enquiry",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Phone: ${phone}`,
    `Audience: ${label}`,
    `Received: ${receivedAt} UTC`,
    "",
    "Message:",
    payload.message,
    "",
    `Reply to the submitter: ${payload.email}`,
  ].join("\n");

  const bodyHtml = `
    <p style="margin: 0 0 20px; font-size: 15px; line-height: 1.6; color: ${colors.muted};">
      A new enquiry landed from the website contact form. Reply to this email to respond directly to the submitter.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 0 0 20px;">
      ${detailRow("Name", escapeHtml(payload.name))}
      ${detailRow(
        "Email",
        `<a href="mailto:${escapeHtml(payload.email)}" style="color: ${colors.accent}; text-decoration: none; font-weight: 600;">${escapeHtml(payload.email)}</a>`,
      )}
      ${detailRow("Phone", escapeHtml(phone))}
      ${detailRow(
        "Audience",
        `<span style="display: inline-block; padding: 4px 10px; border-radius: 999px; background-color: ${colors.accentSoft}; color: ${colors.accent}; font-size: 13px; font-weight: 700;">${escapeHtml(label)}</span>`,
      )}
      ${detailRow("Received", `${escapeHtml(receivedAt)} UTC`, true)}
    </table>
    <div style="background-color: ${colors.bg}; border: 1px solid ${colors.border}; border-radius: 12px; padding: 18px 20px;">
      <p style="margin: 0 0 8px; font-size: 12px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: ${colors.muted};">
        Message
      </p>
      <p style="margin: 0; font-size: 15px; line-height: 1.65; color: ${colors.text}; white-space: pre-wrap;">${escapeHtml(payload.message)}</p>
    </div>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin: 28px 0 0;">
      <tr>
        <td style="border-radius: 999px; background-color: ${colors.accent};">
          <a href="mailto:${escapeHtml(payload.email)}?subject=${encodeURIComponent(`Re: Your enquiry to ${siteConfig.name}`)}" style="display: inline-block; padding: 12px 22px; font-size: 14px; font-weight: 700; color: #ffffff; text-decoration: none;">
            Reply to ${escapeHtml(payload.name.split(" ")[0] || "submitter")}
          </a>
        </td>
      </tr>
    </table>
  `;

  return {
    subject: `New enquiry from ${payload.name} (${label})`,
    text,
    html: emailShell({
      preheader: `${payload.name} · ${label} · ${payload.email}`,
      eyebrow: "New enquiry",
      title: "Someone reached out on the website",
      bodyHtml,
      footerNote: `Sent automatically from the ${escapeHtml(siteConfig.name)} contact form.`,
    }),
  };
}

function buildThankYouEmail(payload: ContactPayload) {
  const firstName = payload.name.trim().split(/\s+/)[0] || payload.name;
  const label = audienceLabel(payload.audience);

  const text = [
    `Hi ${firstName},`,
    "",
    `Thanks for getting in touch with ${siteConfig.name}. We received your message and a person on our team will reply within one business day.`,
    "",
    `What you told us: ${label}`,
    "",
    "If anything urgent comes up before then, just reply to this email.",
    "",
    `— ${siteConfig.name}`,
    siteConfig.tagline,
  ].join("\n");

  const bodyHtml = `
    <p style="margin: 0 0 16px; font-size: 16px; line-height: 1.6; color: ${colors.text};">
      Hi ${escapeHtml(firstName)},
    </p>
    <p style="margin: 0 0 16px; font-size: 16px; line-height: 1.65; color: ${colors.text};">
      Thanks for writing to ${escapeHtml(siteConfig.name)}. We received your message and a person on our team will get back to you within
      <strong>one business day</strong>.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 0 0 22px; background-color: ${colors.accentSoft}; border-radius: 12px;">
      <tr>
        <td style="padding: 16px 18px;">
          <p style="margin: 0 0 4px; font-size: 12px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: ${colors.accent};">
            What you selected
          </p>
          <p style="margin: 0; font-size: 15px; font-weight: 600; color: ${colors.navy};">
            ${escapeHtml(label)}
          </p>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 22px; font-size: 15px; line-height: 1.65; color: ${colors.muted};">
      No action needed on your side. If something urgent comes up before we reply, just respond to this email and it will reach us.
    </p>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td style="border-radius: 999px; background-color: ${colors.navy};">
          <a href="${siteConfig.url}" style="display: inline-block; padding: 12px 22px; font-size: 14px; font-weight: 700; color: #ffffff; text-decoration: none;">
            Visit our website
          </a>
        </td>
      </tr>
    </table>
  `;

  return {
    subject: `We received your message — ${siteConfig.name}`,
    text,
    html: emailShell({
      preheader: `Thanks ${firstName} — we got your message and will reply within one business day.`,
      eyebrow: "Message received",
      title: "Thank you for reaching out",
      bodyHtml,
      footerNote: `You are receiving this because you submitted the contact form on ${escapeHtml(siteConfig.url.replace(/^https?:\/\//, ""))}.`,
    }),
  };
}

export async function sendContactEmails(payload: ContactPayload): Promise<void> {
  const apiKey = requireEnv("RESEND_API_KEY");
  const from = requireEnv("CONTACT_FROM_EMAIL");
  const notifyTo = requireEnv("CONTACT_NOTIFY_TO");

  const resend = new Resend(apiKey);
  const admin = buildAdminEmail(payload);
  const thankYou = buildThankYouEmail(payload);
  const logo = getLogoAttachment();
  const attachments = logo ? [logo] : undefined;

  const [adminResult, thankYouResult] = await Promise.all([
    resend.emails.send({
      from,
      to: notifyTo,
      replyTo: payload.email,
      subject: admin.subject,
      text: admin.text,
      html: admin.html,
      attachments,
    }),
    resend.emails.send({
      from,
      to: payload.email,
      replyTo: notifyTo,
      subject: thankYou.subject,
      text: thankYou.text,
      html: thankYou.html,
      attachments,
    }),
  ]);

  if (adminResult.error) {
    throw new Error(adminResult.error.message || "Failed to send admin notification email.");
  }
  if (thankYouResult.error) {
    throw new Error(
      thankYouResult.error.message || "Failed to send confirmation email.",
    );
  }
}
