import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Resend } from "resend";
import type { NewsletterValues } from "@/lib/validations";
import { siteConfig } from "@/config/site";

type NewsletterPayload = Omit<NewsletterValues, "website">;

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
    console.error("[newsletter] logo attachment unavailable:", error);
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

function buildAdminEmail(payload: NewsletterPayload) {
  const receivedAt = formatReceivedAt();

  const text = [
    "New newsletter subscription",
    "",
    `Email: ${payload.email}`,
    `Received: ${receivedAt} UTC`,
    "",
    "Source: website newsletter form",
  ].join("\n");

  const bodyHtml = `
    <p style="margin: 0 0 20px; font-size: 15px; line-height: 1.6; color: ${colors.muted};">
      Someone joined the hiring news list from the website footer.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 0;">
      ${detailRow(
        "Email",
        `<a href="mailto:${escapeHtml(payload.email)}" style="color: ${colors.accent}; text-decoration: none; font-weight: 600;">${escapeHtml(payload.email)}</a>`,
      )}
      ${detailRow("Source", "Website newsletter")}
      ${detailRow("Received", `${escapeHtml(receivedAt)} UTC`, true)}
    </table>
  `;

  return {
    subject: `New newsletter subscriber: ${payload.email}`,
    text,
    html: emailShell({
      preheader: `${payload.email} joined the newsletter`,
      eyebrow: "Newsletter",
      title: "New subscriber on the list",
      bodyHtml,
      footerNote: `Sent automatically from the ${escapeHtml(siteConfig.name)} newsletter form.`,
    }),
  };
}

function buildThankYouEmail(payload: NewsletterPayload) {
  const text = [
    `Thanks for joining the ${siteConfig.name} list.`,
    "",
    "You will get occasional notes on the US and Canadian tech market, India hiring, and what is actually getting people hired.",
    "",
    "No spam, and you can unsubscribe by replying to any of these emails.",
    "",
    `— ${siteConfig.name}`,
    siteConfig.tagline,
  ].join("\n");

  const bodyHtml = `
    <p style="margin: 0 0 16px; font-size: 16px; line-height: 1.6; color: ${colors.text};">
      You are on the list.
    </p>
    <p style="margin: 0 0 16px; font-size: 16px; line-height: 1.65; color: ${colors.text};">
      Expect occasional notes on the US and Canadian tech market, India hiring, and what is actually getting people hired — not a weekly flood.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 0 0 22px; background-color: ${colors.accentSoft}; border-radius: 12px;">
      <tr>
        <td style="padding: 16px 18px;">
          <p style="margin: 0 0 4px; font-size: 12px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: ${colors.accent};">
            Subscribed as
          </p>
          <p style="margin: 0; font-size: 15px; font-weight: 600; color: ${colors.navy};">
            ${escapeHtml(payload.email)}
          </p>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 22px; font-size: 15px; line-height: 1.65; color: ${colors.muted};">
      Want off the list later? Reply to any of these emails and we will remove you.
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
    subject: `You are subscribed — ${siteConfig.name}`,
    text,
    html: emailShell({
      preheader: "You are on the INFINITCORE IT hiring news list.",
      eyebrow: "Newsletter",
      title: "Thanks for subscribing",
      bodyHtml,
      footerNote: `You are receiving this because you subscribed on ${escapeHtml(siteConfig.url.replace(/^https?:\/\//, ""))}.`,
    }),
  };
}

export async function sendNewsletterEmails(payload: NewsletterPayload): Promise<void> {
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
