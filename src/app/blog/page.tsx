import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/pages/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/data/images";
import { sanityFetch } from "@/sanity/lib/live";
import { POSTS_QUERY } from "@/sanity/lib/queries";
import { siteConfig } from "@/config/site";
import type { PostCard } from "@/sanity/types";

/*
 * The blog is not launching yet. Build prompt v2 §8 keeps it as "structure
 * ready, not launching": the code stays on disk, but the route is absent from
 * the nav, the footer and the sitemap, and is not indexed.
 *
 * To launch it: drop the `robots` block below, re-add "/blog" to
 * src/app/sitemap.ts, and put a link back in the footer.
 */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Blog",
  description:
    "Notes on hiring and engineering practice from Infinit Core IT.",
  openGraph: {
    title: "Blog",
    description:
      "Notes on hiring and engineering practice from Infinit Core IT.",
    url: `${siteConfig.url}/blog`,
    type: "website",
  },
  alternates: {
    canonical: "/blog",
  },
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export default async function BlogPage() {
  let posts: PostCard[] = [];
  try {
    const { data } = await sanityFetch({
      query: POSTS_QUERY,
      stega: false,
    });
    posts = (data ?? []) as PostCard[];
  } catch (error) {
    console.error("[blog] Sanity fetch failed:", error);
  }

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Insights from the work"
        lead="Hiring and engineering practice, written by people doing the work."
        image={images.blog}
      />

      <Section className="bg-bg">
        {posts.length === 0 ? (
          <p className="text-text-secondary">
            Articles are on the way. Check back soon, or{" "}
            <Link
              href="/contact"
              className="font-medium text-accent underline-offset-4 hover:underline"
            >
              get in touch
            </Link>{" "}
            if you have a topic to suggest.
          </p>
        ) : (
          <ul className="divide-y divide-border border-y border-border">
            {posts.map((post, index) => (
              <Reveal key={post._id} delay={index * 0.05}>
                <li>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col gap-3 py-8 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5 text-[0.75rem] text-text-muted">
                        {post.category ? (
                          <>
                            <span className="font-semibold tracking-[0.1em] text-accent uppercase">
                              {post.category}
                            </span>
                            <span aria-hidden="true">&middot;</span>
                          </>
                        ) : null}
                        {post.publishedAt ? (
                          <time dateTime={post.publishedAt}>
                            {formatDate(post.publishedAt)}
                          </time>
                        ) : null}
                        {post.readingTime ? (
                          <>
                            <span aria-hidden="true">&middot;</span>
                            <span>{post.readingTime}</span>
                          </>
                        ) : null}
                      </div>
                      <h2 className="mt-2 font-display text-[1.375rem] font-bold text-text-primary transition-colors group-hover:text-accent">
                        {post.title}
                      </h2>
                      {post.excerpt ? (
                        <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-text-secondary">
                          {post.excerpt}
                        </p>
                      ) : null}
                    </div>
                    <ArrowRight
                      className="h-5 w-5 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        )}
      </Section>
    </>
  );
}
