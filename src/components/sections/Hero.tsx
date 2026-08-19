'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/ui/Container';
import { CoreLine } from '@/components/ui/CoreLine';
import { CtaButton } from '@/components/ui/CtaButton';
import { hero } from '@/data/homepage';

/**
 * v2 §01. Full viewport on desktop, 88vh on mobile, navy-950 ground, the core
 * line behind the type at 40% so it never competes with it.
 *
 * Two primary CTAs side by side. v2 is explicit that this is the only place on
 * the page where two primary actions are acceptable, because they mirror the
 * two pillars.
 */
const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduced = useReducedMotion();

  const rise = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { y: '110%' },
          animate: { y: '0%' },
          transition: { duration: 1, delay, ease: EASE },
        };

  const fade = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE },
        };

  return (
    <section className="relative isolate flex min-h-[88svh] items-center overflow-hidden bg-navy-deep text-on-navy lg:min-h-screen">
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-40">
        <CoreLine variant="ambient" />
      </div>

      <Container className="relative py-24 md:py-32">
        <motion.p
          {...fade(0)}
          className="font-mono text-[0.75rem] tracking-[0.24em] text-accent-on-navy uppercase"
        >
          {hero.eyebrow}
        </motion.p>

        <h1 className="mt-7 max-w-[15ch] font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-white">
          {hero.headline.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span className="block" {...rise(0.1 + i * 0.09)}>
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          {...fade(0.4)}
          className="mt-8 max-w-[52ch] text-[1.0625rem] leading-[1.7] text-on-navy md:text-[1.1875rem]"
        >
          {hero.subhead}
        </motion.p>

        <motion.div {...fade(0.55)} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <CtaButton href={hero.primaryCta.href} size="lg" withArrow={false}>
            {hero.primaryCta.label}
          </CtaButton>
          <CtaButton href={hero.secondaryCta.href} variant="onDark" size="lg" withArrow={false}>
            {hero.secondaryCta.label}
          </CtaButton>
        </motion.div>
      </Container>
    </section>
  );
}
