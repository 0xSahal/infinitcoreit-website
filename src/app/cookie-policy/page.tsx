import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalTemplate } from "@/components/pages/LegalTemplate";
import { getLegalPage } from "@/data/legal";

const page = getLegalPage("cookie-policy");

export const metadata: Metadata = {
  title: page?.title ?? "Cookie Policy",
  description: page?.summary,
};

export default function CookiePolicyPage() {
  if (!page) notFound();
  return <LegalTemplate page={page} />;
}
