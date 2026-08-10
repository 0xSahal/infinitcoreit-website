import { NextResponse } from "next/server";
import { saveContactSubmission } from "@/lib/db/contactSubmissions";
import { sendContactEmails } from "@/lib/email/contact";
import { contactSchema } from "@/lib/validations";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const { website, ...payload } = parsed.data;

  // Honeypot: bots fill this; real users never see it. Silent success, no side effects.
  if (website && website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  let submissionId: string;

  try {
    submissionId = await saveContactSubmission(payload);
  } catch (error) {
    console.error("[contact] database write failed:", error);
    return NextResponse.json(
      {
        error:
          "We could not send your message just now. Please try again in a moment.",
      },
      { status: 500 },
    );
  }

  try {
    await sendContactEmails(payload);
  } catch (error) {
    // Lead is already stored — do not 500 (avoids duplicate inserts on retry).
    console.error("[contact] email delivery failed after save:", {
      submissionId,
      error,
    });
  }

  return NextResponse.json({ ok: true });
}
