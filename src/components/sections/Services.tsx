import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { DynIcon } from '@/components/ui/DynIcon';
import { servicePillars } from '@/data/services';
import { cn } from '@/lib/utils';

export function Services() {
  return (
    <Section id="services" className="bg-bg">
      <SectionHeading
        title="What we actually do"
        intro="Six service lines that share one pipeline. The recruiters know what the engineers can build, and the trainers know what the recruiters are being asked for."
      />

      <div className="mt-14 grid gap-px overflow-hidden rounded-card border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
        {servicePillars.map((pillar, index) => (
          <Reveal
            key={pillar.id}
            delay={Math.min(index, 3) * 0.06}
            className={cn(pillar.span === 'wide' && 'lg:col-span-2')}
          >
            <Link
              href={pillar.href}
              className="group flex h-full flex-col bg-surface p-7 transition-colors duration-300 hover:bg-bg-secondary sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-[0.6875rem] font-semibold tracking-[0.14em] text-accent uppercase">
                  {pillar.outcome}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-5 flex items-center gap-3">
                <DynIcon name={pillar.icon} className="h-5 w-5 text-text-primary" />
                <h3 className="font-display text-[1.1875rem] font-bold">{pillar.title}</h3>
              </div>

              <p className="mt-3 text-[0.9375rem] leading-relaxed text-text-secondary">
                {pillar.description}
              </p>

              <ul className="mt-auto flex flex-wrap gap-x-2 gap-y-2 pt-6">
                {pillar.points.map((point) => (
                  <li
                    key={point}
                    className="rounded-pill border border-border px-2.5 py-1 text-[0.75rem] text-text-muted"
                  >
                    {point}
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
