import { AlertTriangle } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { differentiators } from '@/data/homepage';
import { siteConfig } from '@/config/site';

/**
 * v2 §06. Four points, each a claim the company can defend rather than an
 * adjective.
 *
 * v2: "Do not ship any of these four until the client confirms each is true.
 * An undeliverable promise on the homepage becomes a dispute in month three."
 *
 * So the guard is structural, not a comment someone can miss: any point still
 * marked unconfirmed carries a badge, and the section shows a review banner
 * until every point is confirmed in src/data/homepage.ts. Flip the flags there
 * and both disappear on their own.
 */
export function WhyInfinitCore() {
  const unconfirmed = differentiators.filter((d) => !d.confirmed).length;

  return (
    <Section id="why" className="bg-bg">
      <SectionHeading
        title={`Why ${siteConfig.name}`}
        intro="Four things we can point at, rather than four adjectives."
      />

      {unconfirmed > 0 && (
        <Reveal>
          <p className="mt-8 flex items-start gap-3 rounded-xl border border-dashed border-accent/50 bg-accent-soft/60 p-4 text-[0.875rem] leading-relaxed text-text-secondary">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            <span>
              <strong className="font-semibold text-text-primary">
                Not cleared for launch.
              </strong>{' '}
              {unconfirmed} of {differentiators.length} claims below are still unconfirmed.
              Confirm each one is true and deliverable, then set its flag in
              <code className="mx-1 font-mono text-[0.8125rem]">src/data/homepage.ts</code>.
              This notice and the badges clear themselves.
            </span>
          </p>
        </Reveal>
      )}

      <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
        {differentiators.map((item, index) => (
          <Reveal key={item.title} delay={Math.min(index, 3) * 0.06}>
            <div className="border-t border-border pt-5">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-[1.125rem] font-semibold text-text-primary">
                  {item.title}
                </h3>
                {!item.confirmed && (
                  <span className="mt-0.5 shrink-0 rounded-pill border border-dashed border-accent/50 px-2 py-0.5 font-mono text-[0.625rem] tracking-[0.1em] text-accent uppercase">
                    Unconfirmed
                  </span>
                )}
              </div>
              <p className="mt-3 max-w-[48ch] text-[0.9375rem] leading-relaxed text-text-secondary">
                {item.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
