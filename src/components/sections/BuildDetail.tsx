import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { buildCards } from '@/data/homepage';

/**
 * v2 §04. Five cards, 3 + 2 on desktop, single column on mobile.
 *
 * Hover shifts the border to blue-600 over 200ms. v2 is explicit: no lift, no
 * shadow, no scale. Do not add them back.
 */
export function BuildDetail() {
  return (
    <Section id="build" className="bg-bg">
      <SectionHeading
        title="What we build"
        intro="Five service lines, one delivery team. The engineers who design a system are the ones who keep it running."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {buildCards.map((card, index) => (
          <Reveal
            key={card.href}
            delay={Math.min(index, 3) * 0.06}
            // 3 + 2 on desktop: a six-column grid where the first three span
            // two each, and the last two span three each.
            className={index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}
          >
            <Link
              href={card.href}
              className="group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-accent-fill sm:p-7 dark:bg-navy-900"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-[1.1875rem] leading-snug font-semibold text-text-primary">
                  {card.title}
                </h3>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-text-muted transition-colors duration-200 group-hover:text-accent"
                  aria-hidden="true"
                />
              </div>

              <p className="mt-3 text-[0.9375rem] leading-relaxed text-text-secondary">
                {card.body}
              </p>

              <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-6">
                {card.tags.map((tag) => (
                  <li
                    key={tag}
                    className="font-mono text-[0.6875rem] tracking-[0.08em] text-text-muted uppercase"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
