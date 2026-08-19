import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalTemplate } from "@/components/pages/LegalTemplate";
import { getLegalPage } from "@/data/legal";

const page = getLegalPage("return-policy");

export const metadata: Metadata = {
  title: page?.title ?? "Return Policy",
  description: page?.summary,
};

export default function ReturnPolicyPage() {
  if (!page) notFound();
  return <LegalTemplate page={page} />;
}
