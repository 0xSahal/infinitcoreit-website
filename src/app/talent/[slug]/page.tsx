import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceTemplate } from "@/components/pages/ServiceTemplate";
import { getTalentPage, talentSlugs } from "@/data/talentPages";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return talentSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getTalentPage(slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.summary,
  };
}

export default async function TalentDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getTalentPage(slug);
  if (!page) notFound();
  return <ServiceTemplate page={page} />;
}
