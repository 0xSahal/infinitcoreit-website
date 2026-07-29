'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { images } from '@/data/images';

/*
 * Composition rationale, so this does not get "tidied" back into a template:
 *
 * One decisive photograph, drenched in the brand navy, carries the whole fold.
 * The reference brief was Linear/Vercel precision, but that lane is the
 * saturated default for anything tech-adjacent and has no people in it. This
 * business is people getting hired, so the discipline is borrowed (exact type,
 * restrained colour, mechanical motion) and the look is not.
 *
 * Deliberately absent, all of them AI tells the brief ruled out:
 *   - the pill/badge above the headline
 *   - a floating "200+ placements" metric card
 *   - an uppercase tracked eyebrow
 *   - a pair of buttons as the only call to action
 *
 * The two doors at the foot of the fold ARE the call to action. They are the
 * dual-track business made physical: a candidate and an employer each find
 * their path without either being demoted.
 */

const EASE = [0.16, 1, 0.3, 1] as const; // ease-out-expo

const headline = ['The interview', 'you cannot get.', 'The hire you', 'cannot make.'];

const doors = [
  {
    label: 'I am looking for a role',
    statement: 'Get in front of someone who can actually hire you',
    href: '#for-you',
  },
  {
    label: 'I am hiring',
    statement: 'Fill the role, or get a team that ships',
    href: '/contact',
  },
];

export function Hero() {
  const reduced = useReducedMotion();

  // Lines rise out of a mask. Under reduced motion everything is simply
  // present: no transform, no stagger, no delay.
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
    <section className="relative isolate flex min-h-[94svh] flex-col justify-end overflow-hidden bg-navy-deep text-on-navy lg:min-h-[min(94svh,940px)]">
      {/* ── The photograph ─────────────────────────────────────────── */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image
          src={images.hero.src}
          alt=""
          fill
          priority
          sizes="100vw"
          // Lifted, not darkened. The frame has to be legible: its job is to
          // say what the business does. Slight desaturation only, so a warm
          // room sits inside the navy instead of fighting it.
          className="object-cover object-center brightness-[1.12] saturate-[0.85]"
        />
        {/*
          The grade resolves a real conflict: the headline needs a dark bed,
          the photograph needs light to be readable at all. So the scrim is
          heavy across the text column on the left and falls away sharply to
          the right, where the people and the code sit. Tuned against measured
          pixel brightness, not by eye; see scripts/hero-proof.mjs.
        */}
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgb(7_12_28/0.98)_0%,rgb(7_12_28/0.95)_34%,rgb(7_12_28/0.72)_56%,rgb(7_12_28/0.32)_78%,rgb(7_12_28/0.12)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(7_12_28/0.5)_0%,rgb(7_12_28/0.06)_22%,rgb(7_12_28/0.08)_62%,rgb(7_12_28/0.97)_100%)]" />
      </div>

      {/* Hairline field: the precision cue, doing the work the glowing orbs
          would otherwise be doing. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.055]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* ── Statement ──────────────────────────────────────────────── */}
      <Container className="relative flex flex-1 flex-col justify-center pt-16 pb-14 md:pt-24 lg:pb-20">
        {/* Capped smaller than the first pass so the longest line stays inside
            the scrimmed left column instead of running across the laptops. */}
        <h1 className="max-w-[16ch] font-display text-[clamp(2.35rem,5.2vw,4.5rem)] leading-[1.0] font-medium tracking-[-0.032em] text-white">
          {headline.map((text, i) => (
            <span key={text} className="block overflow-hidden pb-[0.08em]">
              <motion.span className="block" {...line(i)}>
                {i > 1 ? <span className="text-white/55">{text}</span> : text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          {...fade(0.55)}
          className="mt-8 max-w-[58ch] text-[1.0625rem] leading-[1.65] text-white/72 md:text-[1.1875rem]"
        >
          We place international talent on OPT, STEM OPT and H1B into US and Canadian tech roles,
          and give growing companies the engineers, testers and cloud teams to ship what is next.
        </motion.p>
      </Container>

      {/* ── The two doors ──────────────────────────────────────────── */}
      <motion.div
        {...fade(0.72)}
        className="relative border-t border-white/14 bg-navy-deep/40 backdrop-blur-[2px]"
      >
        <Container className="grid sm:grid-cols-2">
          {doors.map((door, i) => (
            <Link
              key={door.href}
              href={door.href}
              className={[
                'group relative flex items-start justify-between gap-6 py-7 transition-colors duration-300',
                'hover:bg-white/[0.045] focus-visible:bg-white/[0.045]',
                // Hairline between the doors, and above them on mobile where
                // they stack. Inset so it reads as a rule, not a box.
                i === 1
                  ? 'border-t border-white/14 sm:border-t-0 sm:border-l sm:pl-8 lg:pl-12'
                  : 'sm:pr-8 lg:pr-12',
              ].join(' ')}
            >
              <span className="min-w-0">
                <span className="block text-[0.9375rem] font-medium text-accent-on-navy">
                  {door.label}
                </span>
                <span className="mt-1.5 block max-w-[26ch] font-display text-[1.0625rem] leading-snug text-white/75 md:text-[1.1875rem]">
                  {door.statement}
                </span>
              </span>

              <span
                aria-hidden="true"
                className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/22 text-white transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent"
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
