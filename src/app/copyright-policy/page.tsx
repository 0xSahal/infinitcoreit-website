import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalTemplate } from "@/components/pages/LegalTemplate";
import { getLegalPage } from "@/data/legal";

const page = getLegalPage("copyright-policy");

export const metadata: Metadata = {
  title: page?.title ?? "Copyright Policy",
  description: page?.summary,
};

export default function CopyrightPolicyPage() {
  if (!page) notFound();
  return <LegalTemplate page={page} />;
}
