import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/pages/PageHero';
import { CtaBand } from '@/components/pages/CtaBand';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { images } from '@/data/images';
import type { ServicePage } from '@/data/servicePages';
import type { ImageKey } from '@/data/images';

/**
 * Shared landing for the two pillars, /services and /talent.
 *
 * The pillars carry equal weight in the business (v2 §2), so they get the same
 * treatment here rather than one reading as the main event and the other as an
 * afterthought.
 */
export function PillarLanding({
  eyebrow,
  title,
  lead,
  image,
  pages,
  geography,
  ctaLabel,
  ctaHref,
  ctaBandTitle,
  ctaBandIntro,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  image: ImageKey;
  pages: ServicePage[];
  geography: string;
  ctaLabel: string;
  ctaHref: string;
  ctaBandTitle: string;
  ctaBandIntro: string;
}) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        image={images[image]}
        primaryCta={{ label: ctaLabel, href: ctaHref }}
        secondaryCta={{ label: 'See our work', href: '/work' }}
      />

      <Section className="bg-bg">
        <p className="font-mono text-[0.8125rem] text-accent">{geography}</p>

        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {pages.map((page, index) => (
            <Reveal key={page.slug} delay={Math.min(index, 3) * 0.06}>
              <li className="h-full">
                <Link
                  href={`/${page.indexHref === '/talent' ? 'talent' : 'services'}/${page.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-accent-fill sm:p-7 dark:bg-navy-900"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="font-display text-[1.1875rem] leading-snug font-semibold text-text-primary">
                      {page.title}
                    </h2>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-text-muted transition-colors duration-200 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-text-secondary">
                    {page.summary}
                  </p>
                  <p className="mt-5 text-[0.8125rem] text-text-muted">{page.audience}</p>
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
      </Section>

      <CtaBand title={ctaBandTitle} intro={ctaBandIntro} />
    </>
  );
}
