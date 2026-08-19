import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseTemplate } from "@/components/pages/CourseTemplate";
import { getCoursePage, courseSlugs } from "@/data/coursePages";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return courseSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getCoursePage(slug);
  if (!page) return {};
  return {
    title: `${page.title} Training`,
    description: page.summary,
  };
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getCoursePage(slug);
  if (!page) notFound();
  return <CourseTemplate page={page} />;
}
