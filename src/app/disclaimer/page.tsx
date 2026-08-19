import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalTemplate } from "@/components/pages/LegalTemplate";
import { getLegalPage } from "@/data/legal";

const page = getLegalPage("disclaimer");

export const metadata: Metadata = {
  title: page?.title ?? "Disclaimer",
  description: page?.summary,
};

export default function DisclaimerPage() {
  if (!page) notFound();
  return <LegalTemplate page={page} />;
}
