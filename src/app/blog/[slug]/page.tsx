import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { PortableTextBlock } from "@portabletext/react";
import { PageHero } from "@/components/pages/PageHero";
import { CtaBand } from "@/components/pages/CtaBand";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PortableText } from "@/components/sanity/PortableText";
import { sanityFetch } from "@/sanity/lib/live";
import { POST_BY_SLUG_QUERY, POST_SLUGS_QUERY } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import { siteConfig } from "@/config/site";
import type { PostDetail, PostSlug } from "@/sanity/types";
import {
  JsonLd,
  buildBlogBreadcrumbJsonLd,
  buildBlogPostingJsonLd,
} from "@/lib/jsonLd";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  try {
    const { data } = await sanityFetch({
      query: POST_SLUGS_QUERY,
      perspective: "published",
      stega: false,
    });
    const rows = (data ?? []) as PostSlug[];
    return rows
      .filter((row): row is { slug: string } => Boolean(row.slug))
      .map((row) => ({ slug: row.slug }));
  } catch (error) {
    console.error("[blog] slug params fetch failed:", error);
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  let post: PostDetail | null = null;
  try {
    const { data } = await sanityFetch({
      query: POST_BY_SLUG_QUERY,
      params: { slug },
      stega: false,
    });
    post = data as PostDetail | null;
  } catch {
    return {};
  }

  if (!post?.slug) return {};

  const title = post.seo?.title || post.title;
  const description = post.seo?.description || post.excerpt || undefined;
  const canonical = `/blog/${post.slug}`;
  const ogImage = post.seo?.image
    ? {
        url: urlFor(post.seo.image).width(1200).height(630).fit("crop").url(),
        width: 1200,
        height: 630,
        alt: post.seo.image.alt || post.title,
      }
    : undefined;

  return {
    title,
    description,
    alternates: { canonical },
    robots: post.seo?.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: "article",
      title,
      description,
      url: `${siteConfig.url}${canonical}`,
      publishedTime: post.publishedAt || undefined,
      modifiedTime: post._updatedAt || undefined,
      authors: post.author?.name ? [post.author.name] : undefined,
      images: ogImage ? [ogImage] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage.url] : undefined,
    },
  };
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  let post: PostDetail | null = null;
  try {
    const { data } = await sanityFetch({
      query: POST_BY_SLUG_QUERY,
      params: { slug },
    });
    post = data as PostDetail | null;
  } catch (error) {
    console.error("[blog] post fetch failed:", error);
    notFound();
  }

  if (!post?.slug) notFound();

  const heroImage = post.mainImage
    ? {
        src: urlFor(post.mainImage).width(2000).height(1125).fit("crop").url(),
        alt: post.mainImage.alt || post.title,
      }
    : undefined;

  const ogImageUrl = post.seo?.image
    ? urlFor(post.seo.image).width(1200).height(630).fit("crop").url()
    : heroImage?.src;

  const categoryLabel = post.categories?.[0]?.title || undefined;

  return (
    <>
      <JsonLd
        data={buildBlogPostingJsonLd({
          title: post.title,
          description: post.seo?.description || post.excerpt || "",
          slug: post.slug,
          publishedAt: post.publishedAt || new Date().toISOString(),
          updatedAt: post._updatedAt,
          imageUrl: ogImageUrl,
          authorName: post.author?.name,
          plainBody: post.plainBody,
        })}
      />
      <JsonLd data={buildBlogBreadcrumbJsonLd(post.title, post.slug)} />

      <PageHero
        eyebrow={categoryLabel}
        title={post.title}
        lead={post.excerpt || ""}
        image={heroImage}
        secondaryCta={{ label: "All articles", href: "/blog" }}
      />

      <Section className="bg-bg">
        <Reveal>
          <p className="mb-8 text-[0.875rem] text-text-muted">
            {post.publishedAt ? (
              <time dateTime={post.publishedAt}>
                {formatDate(post.publishedAt)}
              </time>
            ) : null}
            {post.readingTime ? (
              <>
                {" · "}
                {post.readingTime}
              </>
            ) : null}
            {post.author?.name ? (
              <>
                {" · "}
                {post.author.name}
              </>
            ) : null}
          </p>
          {post.body ? (
            <PortableText value={post.body as PortableTextBlock[]} />
          ) : null}
          <p className="mt-10">
            <Link
              href="/blog"
              className="font-medium text-accent underline-offset-4 hover:underline"
            >
              ← Back to all articles
            </Link>
          </p>
        </Reveal>
      </Section>

      <CtaBand
        title="Have a question this article raised?"
        intro="Ask us directly. We would rather clarify than leave you guessing."
      />
    </>
  );
}
