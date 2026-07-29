import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { posts } from '@/data/posts';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export function Insights() {
  if (posts.length === 0) return null;

  return (
    <Section id="insights" className="bg-bg-secondary">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          title="Insights"
          intro="Notes on hiring, visas and engineering practice, written by the people doing the work."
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
          <Reveal key={post.slug} delay={index * 0.08}>
            <article className="group relative h-full border-t border-border pt-5 transition-colors duration-300 hover:border-accent">
              <div className="flex items-center gap-2.5 text-[0.75rem] text-text-muted">
                <span className="font-semibold tracking-[0.1em] text-accent uppercase">
                  {post.category}
                </span>
                <span aria-hidden="true">&middot;</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.isPlaceholder && (
                  <span className="ml-auto rounded-pill border border-dashed border-accent/50 px-2 py-0.5 text-[0.625rem] font-semibold tracking-[0.1em] text-accent uppercase">
                    Sample
                  </span>
                )}
              </div>

              <h3 className="mt-3.5 font-display text-[1.125rem] leading-snug font-bold">
                <Link href="/blog" className="transition-colors group-hover:text-accent">
                  <span className="absolute inset-0" aria-hidden="true" />
                  {post.title}
                </Link>
              </h3>

              <p className="mt-2.5 text-[0.875rem] leading-relaxed text-text-secondary">
                {post.excerpt}
              </p>
              <p className="mt-4 text-[0.75rem] text-text-muted">{post.readingTime}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
