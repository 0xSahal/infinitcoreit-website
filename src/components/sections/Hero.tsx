'use client';

import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight, BadgeCheck } from 'lucide-react';
import { CtaButton } from '@/components/ui/CtaButton';
import { Container } from '@/components/ui/Container';
import { images } from '@/data/images';

const ease = [0.22, 1, 0.36, 1] as const;

/** The hero earns a real entrance sequence. Everything else uses Reveal. */
const line = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay: 0.1 + i * 0.09, ease },
  }),
};

const quickFacts = ['OPT / STEM OPT / H1B', 'US & Canada staffing', '25 training programs'];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '11%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-bg pt-10 pb-20 md:pt-16 lg:pb-28">
      {/* Ambient glow, anchored behind the copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 h-[38rem] w-[38rem] rounded-full opacity-70 blur-3xl"
        style={{
          background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 68%)',
        }}
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* ── Copy ─────────────────────────────────────────────── */}
          <div>
            <motion.div
              custom={0}
              variants={line}
              initial={reduced ? undefined : 'hidden'}
              animate={reduced ? undefined : 'visible'}
              className="inline-flex items-center gap-2 rounded-pill border border-border bg-surface py-1.5 pr-4 pl-1.5"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-accent-soft text-accent">
                <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-[0.8125rem] font-medium text-text-secondary">
                Staffing, consulting and training under one roof
              </span>
            </motion.div>

            <h1 className="mt-7 text-[clamp(2.4rem,5.6vw,4.15rem)] leading-[1.03] font-extrabold">
              <motion.span
                custom={1}
                variants={line}
                initial={reduced ? undefined : 'hidden'}
                animate={reduced ? undefined : 'visible'}
                className="block"
              >
                The talent side
              </motion.span>
              <motion.span
                custom={2}
                variants={line}
                initial={reduced ? undefined : 'hidden'}
                animate={reduced ? undefined : 'visible'}
                className="block"
              >
                and the build side.
              </motion.span>
              <motion.span
                custom={3}
                variants={line}
                initial={reduced ? undefined : 'hidden'}
                animate={reduced ? undefined : 'visible'}
                className="block text-accent"
              >
                Handled.
              </motion.span>
            </h1>

            <motion.p
              custom={4}
              variants={line}
              initial={reduced ? undefined : 'hidden'}
              animate={reduced ? undefined : 'visible'}
              className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-text-secondary md:text-[1.125rem]"
            >
              We get international talent into US and Canadian tech roles, and we give growing
              companies the engineers, testers and cloud teams to ship what is next. One partner,
              both sides of the hire.
            </motion.p>

            <motion.div
              custom={5}
              variants={line}
              initial={reduced ? undefined : 'hidden'}
              animate={reduced ? undefined : 'visible'}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <CtaButton href="#for-you" size="lg" withArrow={false} className="sm:w-auto">
                Find your next role
              </CtaButton>
              <CtaButton href="/contact" variant="secondary" size="lg">
                Hire IT talent
              </CtaButton>
            </motion.div>

            <motion.ul
              custom={6}
              variants={line}
              initial={reduced ? undefined : 'hidden'}
              animate={reduced ? undefined : 'visible'}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-border pt-6"
            >
              {quickFacts.map((fact) => (
                <li key={fact} className="flex items-center gap-2 text-[0.8125rem] text-text-muted">
                  <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                  {fact}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* ── Media ────────────────────────────────────────────── */}
          <motion.div
            initial={reduced ? undefined : { clipPath: 'inset(0 0 100% 0)', opacity: 0 }}
            animate={reduced ? undefined : { clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
            transition={{ duration: 1.05, delay: 0.24, ease }}
            className="relative"
          >
            <motion.div
              style={reduced ? undefined : { y: mediaY, scale: mediaScale }}
              className="relative aspect-[4/5] overflow-hidden rounded-card sm:aspect-[5/4] lg:aspect-[4/4.4]"
            >
              <Image
                src={images.hero.src}
                alt={images.hero.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover"
              />
              {/* Navy wash keeps the photo on-brand in both themes */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-navy-deep/85 via-navy/35 to-transparent"
              />

              {/* Floating stat card */}
              <div className="absolute right-4 bottom-4 left-4 rounded-xl border border-white/15 bg-navy-deep/70 p-4 backdrop-blur-md sm:right-auto sm:left-5 sm:max-w-[17rem]">
                <p className="font-display text-[1.75rem] leading-none font-extrabold text-white">
                  200+
                </p>
                <p className="mt-1.5 text-[0.8125rem] leading-snug text-white/70">
                  candidates placed in full-time roles across the US and Canada
                </p>
                <a
                  href="#process"
                  className="group mt-3 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-white"
                >
                  See how it works
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.div>

            {/* Accent frame offset behind the photo */}
            <div
              aria-hidden="true"
              className="absolute -right-3 -bottom-3 -z-10 h-full w-full rounded-card border border-accent/30"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
