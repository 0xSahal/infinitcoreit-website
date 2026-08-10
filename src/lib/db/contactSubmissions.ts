import type { ContactValues } from "@/lib/validations";
import { getDb } from "@/lib/db/mongodb";

type ContactPayload = Omit<ContactValues, "website">;

export type ContactSubmission = {
  name: string;
  email: string;
  phone: string;
  audience: ContactPayload["audience"];
  message: string;
  createdAt: Date;
  source: "website-contact";
  status: "new";
};

export async function saveContactSubmission(
  payload: ContactPayload,
): Promise<string> {
  const db = await getDb();
  const doc: ContactSubmission = {
    name: payload.name,
    email: payload.email,
    phone: payload.phone?.trim() || "",
    audience: payload.audience,
    message: payload.message,
    createdAt: new Date(),
    source: "website-contact",
    status: "new",
  };

  const result = await db.collection<ContactSubmission>("contact_submissions").insertOne(doc);
  return result.insertedId.toHexString();
}
