'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { images } from '@/data/images';

/*
 * One decisive photograph carries the fold.
 * Light theme: light wash + dark type (matches the theme-aware header).
 * Dark theme: navy grade + light type.
 *
 * Deliberately absent: pill/badge, floating metric card, tracked eyebrow,
 * dual CTA buttons as the only action. The two doors ARE the call to action.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

const headline = ['We build', 'your software.', 'We staff', 'your team.'];

const doors = [
  {
    label: 'Start a project',
    statement: 'Software, web, QA and cloud, delivered end to end by our own team',
    href: '/contact',
  },
  {
    label: 'Hire engineers',
    statement: 'Contract, contract-to-hire, permanent placement and dedicated teams',
    href: '/contact?enquiry=hiring',
  },
];

export function Hero() {
  const reduced = useReducedMotion();

  const line = (i: number) =>
    reduced
      ? {}
      : {
          initial: { y: '110%' },
          animate: { y: '0%' },
          transition: { duration: 1, delay: 0.08 + i * 0.075, ease: EASE },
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
    <section className="relative isolate flex min-h-[94svh] flex-col justify-end overflow-hidden bg-bg text-text-primary lg:min-h-[min(94svh,940px)] dark:bg-navy-deep dark:text-on-navy">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image
          src={images.hero.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[1.12] saturate-[0.85]"
        />
        {/* Light: white wash only. Dark: navy grade. */}
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgb(255_255_255/0.97)_0%,rgb(255_255_255/0.94)_34%,rgb(255_255_255/0.72)_56%,rgb(255_255_255/0.28)_78%,rgb(255_255_255/0.08)_100%)] dark:bg-[linear-gradient(100deg,rgb(7_12_28/0.98)_0%,rgb(7_12_28/0.95)_34%,rgb(7_12_28/0.72)_56%,rgb(7_12_28/0.32)_78%,rgb(7_12_28/0.12)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(255_255_255/0.55)_0%,rgb(255_255_255/0.08)_22%,rgb(255_255_255/0.12)_62%,rgb(255_255_255/0.96)_100%)] dark:bg-[linear-gradient(to_bottom,rgb(7_12_28/0.5)_0%,rgb(7_12_28/0.06)_22%,rgb(7_12_28/0.08)_62%,rgb(7_12_28/0.97)_100%)]" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04] dark:opacity-[0.055]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      <Container className="relative flex flex-1 flex-col justify-center pt-16 pb-14 md:pt-24 lg:pb-20">
        <h1 className="max-w-[16ch] font-display text-[clamp(2.35rem,5.2vw,4.5rem)] leading-[1.0] font-medium tracking-[-0.032em] text-text-primary dark:text-white">
          {headline.map((text, i) => (
            <span key={text} className="block overflow-hidden pb-[0.08em]">
              <motion.span className="block" {...line(i)}>
                {i > 1 ? (
                  <span className="text-text-secondary dark:text-white/55">{text}</span>
                ) : (
                  text
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          {...fade(0.55)}
          className="mt-8 max-w-[58ch] text-[1.0625rem] leading-[1.65] text-text-secondary md:text-[1.1875rem] dark:text-white/72"
        >
          Two halves of one business. We design, build and ship products for companies in the
          US, Canada, the UK and the Gulf. And we place screened engineers with teams across
          India, shortlisted in five working days.
        </motion.p>
      </Container>

      <motion.div
        {...fade(0.72)}
        className="relative border-t border-border bg-bg/70 backdrop-blur-[2px] dark:border-white/14 dark:bg-navy-deep/40"
      >
        <Container className="grid sm:grid-cols-2">
          {doors.map((door, i) => (
            <Link
              key={door.href}
              href={door.href}
              className={[
                'group relative flex items-start justify-between gap-6 py-7 transition-colors duration-300',
                'hover:bg-bg-secondary focus-visible:bg-bg-secondary dark:hover:bg-white/[0.045] dark:focus-visible:bg-white/[0.045]',
                i === 1
                  ? 'border-t border-border sm:border-t-0 sm:border-l sm:pl-8 lg:pl-12 dark:border-white/14'
                  : 'sm:pr-8 lg:pr-12',
              ].join(' ')}
            >
              <span className="min-w-0">
                <span className="block text-[0.9375rem] font-medium text-accent dark:text-accent-on-navy">
                  {door.label}
                </span>
                <span className="mt-1.5 block max-w-[26ch] font-display text-[1.0625rem] leading-snug text-text-secondary md:text-[1.1875rem] dark:text-white/75">
                  {door.statement}
                </span>
              </span>

              <span
                aria-hidden="true"
                className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border-strong text-text-primary transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent dark:border-white/22 dark:text-white"
              >
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </Container>
      </motion.div>
    </section>
  );
}
