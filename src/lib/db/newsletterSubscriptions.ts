import type { NewsletterValues } from "@/lib/validations";
import { getDb } from "@/lib/db/mongodb";

type NewsletterPayload = Omit<NewsletterValues, "website">;

export type NewsletterSubscription = {
  email: string;
  createdAt: Date;
  source: "website-newsletter";
  status: "subscribed";
};

export type SaveNewsletterResult =
  | { id: string; alreadySubscribed: false }
  | { id: null; alreadySubscribed: true };

let indexReady: Promise<void> | null = null;

async function ensureEmailIndex() {
  if (!indexReady) {
    indexReady = (async () => {
      const db = await getDb();
      await db
        .collection<NewsletterSubscription>("newsletter_subscriptions")
        .createIndex({ email: 1 }, { unique: true });
    })().catch((error) => {
      indexReady = null;
      throw error;
    });
  }
  await indexReady;
}

export async function saveNewsletterSubscription(
  payload: NewsletterPayload,
): Promise<SaveNewsletterResult> {
  await ensureEmailIndex();

  const db = await getDb();
  const doc: NewsletterSubscription = {
    email: payload.email,
    createdAt: new Date(),
    source: "website-newsletter",
    status: "subscribed",
  };

  try {
    const result = await db
      .collection<NewsletterSubscription>("newsletter_subscriptions")
      .insertOne(doc);
    return { id: result.insertedId.toHexString(), alreadySubscribed: false };
  } catch (error) {
    // Duplicate key — already on the list.
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code?: number }).code === 11000
    ) {
      return { id: null, alreadySubscribed: true };
    }
    throw error;
  }
}
