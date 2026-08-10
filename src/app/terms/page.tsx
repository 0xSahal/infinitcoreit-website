import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalTemplate } from "@/components/pages/LegalTemplate";
import { getLegalPage } from "@/data/legal";

const page = getLegalPage("terms");

export const metadata: Metadata = {
  title: page?.title ?? "Terms of Use",
  description: page?.summary,
};

export default function TermsPage() {
  if (!page) notFound();
  return <LegalTemplate page={page} />;
}
