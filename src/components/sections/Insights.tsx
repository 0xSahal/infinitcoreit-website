import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { sanityFetch } from "@/sanity/lib/live";
import { POSTS_LIMIT_QUERY } from "@/sanity/lib/queries";
import type { PostCard } from "@/sanity/types";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export async function Insights() {
  let posts: PostCard[] = [];
  try {
    const { data } = await sanityFetch({
      query: POSTS_LIMIT_QUERY,
      stega: false,
    });
    posts = (data ?? []) as PostCard[];
  } catch (error) {
    console.error("[insights] Sanity fetch failed:", error);
    return null;
  }

  if (!posts.length) return null;

  return (
    <Section id="insights" className="bg-bg-secondary">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          title="Insights"
          intro="Notes on hiring and engineering practice, written by the people doing the work."
          className="md:max-w-xl"
        />
        <Link
          href="/blog"
          className="group inline-flex shrink-0 items-center gap-2 text-[0.9375rem] font-semibold text-accent"
        >
          Read the blog
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {posts.map((post, index) => (
          <Reveal key={post._id} delay={index * 0.08}>
            <article className="group relative h-full border-t border-border pt-5 transition-colors duration-300 hover:border-accent">
              <div className="flex items-center gap-2.5 text-[0.75rem] text-text-muted">
                {post.category ? (
                  <span className="font-semibold tracking-[0.1em] text-accent uppercase">
                    {post.category}
                  </span>
                ) : null}
                {post.category && post.publishedAt ? (
                  <span aria-hidden="true">&middot;</span>
                ) : null}
                {post.publishedAt ? (
                  <time dateTime={post.publishedAt}>
                    {formatDate(post.publishedAt)}
                  </time>
                ) : null}
              </div>

              <h3 className="mt-3.5 font-display text-[1.125rem] leading-snug font-bold">
                <Link
                  href={`/blog/${post.slug}`}
                  className="transition-colors group-hover:text-accent"
                >
                  <span className="absolute inset-0" aria-hidden="true" />
                  {post.title}
                </Link>
              </h3>

              {post.excerpt ? (
                <p className="mt-2.5 text-[0.875rem] leading-relaxed text-text-secondary">
                  {post.excerpt}
                </p>
              ) : null}
              {post.readingTime ? (
                <p className="mt-4 text-[0.75rem] text-text-muted">
                  {post.readingTime}
                </p>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
