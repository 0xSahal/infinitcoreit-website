import { NextResponse } from "next/server";
import { saveNewsletterSubscription } from "@/lib/db/newsletterSubscriptions";
import { sendNewsletterEmails } from "@/lib/email/newsletter";
import { newsletterSchema } from "@/lib/validations";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = newsletterSchema.safeParse(body);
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

  let saveResult: Awaited<ReturnType<typeof saveNewsletterSubscription>>;

  try {
    saveResult = await saveNewsletterSubscription(payload);
  } catch (error) {
    console.error("[newsletter] database write failed:", error);
    return NextResponse.json(
      {
        error:
          "We could not complete your subscription just now. Please try again in a moment.",
      },
      { status: 500 },
    );
  }

  if (saveResult.alreadySubscribed) {
    return NextResponse.json({ ok: true, alreadySubscribed: true });
  }

  try {
    await sendNewsletterEmails(payload);
  } catch (error) {
    // Subscriber is already stored — do not 500 (avoids duplicate inserts on retry).
    console.error("[newsletter] email delivery failed after save:", {
      subscriptionId: saveResult.id,
      error,
    });
  }

  return NextResponse.json({ ok: true, alreadySubscribed: false });
}
