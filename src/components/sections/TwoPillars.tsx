'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { CoreLine } from '@/components/ui/CoreLine';
import { Reveal } from '@/components/ui/Reveal';
import { pillars } from '@/data/homepage';

/**
 * v2 §02. The section that answers the brief: everything about the business is
 * legible here.
 *
 * The band splits in half. The core line enters, splits into two loops and
 * rejoins, echoing the double-o in the logo. On mobile the halves stack with a
 * mist-200 hairline at 20% and the line splits along the vertical axis.
 *
 * The 01 / 02 numbers label rather than order: these are two halves of one
 * business, not a sequence. v2 keeps them small and quiet for that reason.
 */
export function TwoPillars() {
  return (
    <section id="pillars" className="relative overflow-hidden bg-navy-deep text-on-navy">
      {/* The split, sitting behind both halves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-50"
      >
        <CoreLine variant="split" className="max-h-full" />
      </div>

      <Container className="relative">
        <div className="grid md:grid-cols-2">
          {pillars.map((pillar, index) => (
            <Reveal
              key={pillar.key}
              delay={index * 0.1}
              className={[
                'py-16 md:py-24',
                // Hairline between the halves, and above the second one when
                // they stack.
                index === 1
                  ? 'border-t border-mist-200/20 md:border-t-0 md:border-l md:pl-10 lg:pl-16'
                  : 'md:pr-10 lg:pr-16',
              ].join(' ')}
            >
              <p className="font-mono text-[0.75rem] tracking-[0.14em] text-muted-on-navy uppercase">
                {pillar.number} / {pillar.label}
              </p>

              <h2 className="mt-5 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-white">
                {pillar.title}
              </h2>

              <p className="mt-4 max-w-[42ch] text-[1rem] leading-[1.7] text-on-navy">
                {pillar.body}
              </p>

              <ul className="mt-8 space-y-2.5">
                {pillar.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-2 text-[0.9375rem] text-on-navy transition-colors duration-200 hover:text-accent-on-navy"
                    >
                      <span
                        aria-hidden="true"
                        className="h-px w-4 bg-mist-200/30 transition-all duration-200 group-hover:w-6 group-hover:bg-accent-on-navy"
                      />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* The only place geography appears on the homepage. It answers
                  the question before anyone asks it. */}
              <p className="mt-8 font-mono text-[0.8125rem] text-accent-on-navy">
                {pillar.geography}
              </p>

              <Link
                href={pillar.cta.href}
                className="group mt-8 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-white"
              >
                {pillar.cta.label}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
