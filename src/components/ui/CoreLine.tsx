'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useId } from 'react';
import { cn } from '@/lib/utils';

/**
 * The core line, the site's signature motif (build prompt v2 §02).
 *
 * One line, three jobs:
 *   ambient  hero, sits behind the type at 40% and does not compete with it
 *   split    the two-pillar band: the line splits into two loops and rejoins,
 *            echoing the double-o in the logo, over 900ms on scroll into view
 *   band     the closing CTA, edge to edge, completing the loop
 *
 * Stroke uses v2's gradient: blue-600 to blue-500 to blue-300.
 *
 * Under prefers-reduced-motion every variant renders its final state with no
 * animation, which v2 §02 requires explicitly.
 */

type Variant = 'ambient' | 'split' | 'band';

const DRAW_MS = 900;

/* Geometry. The split shape is literally a line entering, opening into two
   loops side by side, and closing again on the far side. */
const ENTRY = 'M 0 120 L 300 120';
const LOOP_LEFT = 'M 300 120 A 110 74 0 1 1 520 120 A 110 74 0 1 1 300 120';
const LOOP_RIGHT = 'M 520 120 A 110 74 0 1 1 740 120 A 110 74 0 1 1 520 120';
const EXIT = 'M 740 120 L 1040 120';

/* Vertical rendering of the same idea, for the stacked mobile layout. */
const V_ENTRY = 'M 120 0 L 120 300';
const V_LOOP_TOP = 'M 120 300 A 74 110 0 1 1 120 520 A 74 110 0 1 1 120 300';
const V_LOOP_BOTTOM = 'M 120 520 A 74 110 0 1 1 120 740 A 74 110 0 1 1 120 520';
const V_EXIT = 'M 120 740 L 120 1040';

export function CoreLine({
  variant = 'ambient',
  className,
}: {
  variant?: Variant;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const gradientId = useId();

  // Segments draw in sequence so the split reads as one continuous gesture
  // rather than four things appearing at once.
  const segment = (order: number, total: number) =>
    reduced
      ? { pathLength: 1 }
      : {
          initial: { pathLength: 0 },
          whileInView: { pathLength: 1 },
          viewport: { once: true, margin: '-15% 0px' },
          transition: {
            duration: DRAW_MS / 1000 / total,
            delay: (order * (DRAW_MS / 1000)) / total,
            ease: 'easeInOut' as const,
          },
        };

  const stroke = `url(#${gradientId})`;

  const Defs = (
    <defs>
      <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="var(--color-blue-600)" />
        <stop offset="52%" stopColor="var(--color-blue-500)" />
        <stop offset="100%" stopColor="var(--color-blue-300)" />
      </linearGradient>
    </defs>
  );

  if (variant === 'split') {
    return (
      <>
        {/* Horizontal, from the md breakpoint up */}
        <svg
          viewBox="0 0 1040 240"
          fill="none"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid meet"
          className={cn('hidden w-full md:block', className)}
        >
          {Defs}
          {[ENTRY, LOOP_LEFT, LOOP_RIGHT, EXIT].map((d, i, all) => (
            <motion.path
              key={d}
              d={d}
              stroke={stroke}
              strokeWidth={1.5}
              strokeLinecap="round"
              {...segment(i, all.length)}
            />
          ))}
        </svg>

        {/* Vertical below md, where the pillars stack (v2 §02) */}
        <svg
          viewBox="0 0 240 1040"
          fill="none"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid meet"
          className={cn('block h-full md:hidden', className)}
        >
          {Defs}
          {[V_ENTRY, V_LOOP_TOP, V_LOOP_BOTTOM, V_EXIT].map((d, i, all) => (
            <motion.path
              key={d}
              d={d}
              stroke={stroke}
              strokeWidth={1.5}
              strokeLinecap="round"
              {...segment(i, all.length)}
            />
          ))}
        </svg>
      </>
    );
  }

  if (variant === 'band') {
    return (
      <svg
        viewBox="0 0 1440 200"
        fill="none"
        aria-hidden="true"
        preserveAspectRatio="none"
        className={cn('w-full', className)}
      >
        {Defs}
        <motion.path
          d="M 0 100 L 560 100 A 90 60 0 1 1 740 100 A 90 60 0 1 1 560 100 M 740 100 L 1440 100"
          stroke={stroke}
          strokeWidth={1.5}
          strokeLinecap="round"
          {...(reduced
            ? { pathLength: 1 }
            : {
                initial: { pathLength: 0 },
                whileInView: { pathLength: 1 },
                viewport: { once: true, margin: '-10% 0px' },
                transition: { duration: 1.4, ease: 'easeInOut' as const },
              })}
        />
      </svg>
    );
  }

  /* ambient: the hero. Wide, slow, and deliberately quiet behind the type. */
  return (
    <svg
      viewBox="0 0 1440 600"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
      className={cn('h-full w-full', className)}
    >
      {Defs}
      <motion.path
        d="M -100 420 C 220 420 260 200 520 200 C 780 200 820 420 1080 420 C 1300 420 1360 300 1560 300"
        stroke={stroke}
        strokeWidth={1.5}
        strokeLinecap="round"
        {...(reduced
          ? { pathLength: 1 }
          : {
              initial: { pathLength: 0 },
              animate: { pathLength: 1 },
              transition: { duration: 2.2, delay: 0.3, ease: 'easeInOut' as const },
            })}
      />
      <motion.path
        d="M -100 300 C 180 300 240 470 480 470 C 720 470 780 300 1020 300 C 1260 300 1320 400 1560 400"
        stroke={stroke}
        strokeWidth={1.5}
        strokeLinecap="round"
        opacity={0.5}
        {...(reduced
          ? { pathLength: 1 }
          : {
              initial: { pathLength: 0 },
              animate: { pathLength: 1 },
              transition: { duration: 2.4, delay: 0.5, ease: 'easeInOut' as const },
            })}
      />
    </svg>
  );
}
