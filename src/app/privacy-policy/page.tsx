import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalTemplate } from "@/components/pages/LegalTemplate";
import { getLegalPage } from "@/data/legal";

const page = getLegalPage("privacy-policy");

export const metadata: Metadata = {
  title: page?.title ?? "Privacy Policy",
  description: page?.summary,
};

export default function PrivacyPolicyPage() {
  if (!page) notFound();
  return <LegalTemplate page={page} />;
}
