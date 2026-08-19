'use client';

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/Section';
import { processSteps } from '@/data/homepage';

/**
 * v2 §07. How an engagement runs, in four steps.
 *
 * Scoped to Build only. Staff has its own three steps in the section above,
 * which is why this one is headed "How we work" rather than anything broader.
 */
export function Process() {
  const trackRef = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 72%', 'end 55%'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });
  const lineScale = useTransform(progress, [0, 1], [0, 1]);

  return (
    <section id="process" className="bg-bg py-20 md:py-28 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              title="How we work"
              intro="The path a build engagement follows. Every stage produces something you can look at, so you are never waiting on a status update to know where the work stands."
            />
          </div>

          <ol ref={trackRef} className="relative space-y-10 pl-12">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[1.09rem] w-px bg-border-strong"
            />
            <motion.div
              aria-hidden="true"
              style={reduced ? { scaleY: 1 } : { scaleY: lineScale }}
              className="absolute top-2 bottom-2 left-[1.09rem] w-px origin-top bg-accent"
            />

            {processSteps.map((step, index) => (
              <motion.li
                key={step.number}
                initial={reduced ? undefined : { opacity: 0, y: 20 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-15% 0px' }}
                transition={{ duration: 0.55, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <span className="absolute top-0 -left-12 grid h-9 w-9 place-items-center rounded-full border border-border bg-bg font-mono text-[0.6875rem] text-text-muted">
                  {step.number}
                </span>
                <h3 className="font-display text-[1.25rem] font-semibold text-text-primary">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-xl text-[0.9375rem] leading-relaxed text-text-secondary">
                  {step.body}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
