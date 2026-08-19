import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { staffSteps, rolesCovered } from '@/data/homepage';

/**
 * v2 §05. Three steps, numbered, because hiring genuinely is a sequence and
 * the numbering carries real information here. That is the exception, not the
 * pattern: numbered markers are not used as scaffolding elsewhere.
 */
export function StaffDetail() {
  return (
    <Section id="staff" className="bg-bg-secondary">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            title="How hiring works"
            intro="You tell us the role. We do the sourcing and the screening, and you spend your time on the candidates worth interviewing."
          />
          <Link
            href="/talent"
            className="group mt-8 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-accent"
          >
            See how we staff
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <ol className="space-y-10">
          {staffSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.08}>
              <li className="border-t border-border pt-5">
                <span className="font-mono text-[0.75rem] tracking-[0.14em] text-accent">
                  {step.number}
                </span>
                <h3 className="mt-2 font-display text-[1.25rem] font-semibold text-text-primary">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[46ch] text-[0.9375rem] leading-relaxed text-text-secondary">
                  {step.body}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>

      <Reveal>
        <div className="mt-14 border-t border-border pt-7">
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.8125rem] text-text-muted">
            {rolesCovered.map((role, i) => (
              <li key={role} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden="true" className="text-text-muted/50">
                    ·
                  </span>
                )}
                {role}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
