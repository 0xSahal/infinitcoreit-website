'use client';

import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/Section';
import { DynIcon } from '@/components/ui/DynIcon';
import { CtaButton } from '@/components/ui/CtaButton';
import { processSteps } from '@/data/process';
import { images } from '@/data/images';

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
    <section id="process" className="relative overflow-hidden bg-bg-secondary py-20 md:py-28 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Sticky left rail */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              title="How we work"
              intro="The path a build engagement follows. Every stage produces something you can look at, so you are never waiting on a status update to know where the work stands."
            />

            <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-card lg:block">
              <Image
                src={images.training.src}
                alt={images.training.alt}
                fill
                sizes="40vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-deep/75 to-transparent"
              />
            </div>

            <div className="mt-8">
              <CtaButton href="/contact" size="md">
                Start a project
              </CtaButton>
            </div>
          </div>

          {/* Scroll-scrubbed stepper */}
          <ol ref={trackRef} className="relative space-y-10 pl-12">
            {/* Rail */}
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
              <ProcessRow key={step.number} index={index} progress={progress} step={step} />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

function ProcessRow({
  step,
  index,
  progress,
}: {
  step: (typeof processSteps)[number];
  index: number;
  progress: ReturnType<typeof useSpring>;
}) {
  const reduced = useReducedMotion();
  const total = processSteps.length;
  // Each row lights up as the scrubbed line passes its position on the rail.
  const threshold = index / total;

  const dotBg = useTransform(progress, (value) =>
    value >= threshold ? 'var(--accent)' : 'var(--bg-secondary)'
  );
  const dotBorder = useTransform(progress, (value) =>
    value >= threshold ? 'var(--accent)' : 'var(--border-strong)'
  );
  const dotColor = useTransform(progress, (value) =>
    value >= threshold ? 'var(--on-accent)' : 'var(--text-muted)'
  );

  return (
    <motion.li
      initial={reduced ? undefined : { opacity: 0, y: 20 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-15% 0px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <motion.span
        style={
          reduced
            ? undefined
            : { backgroundColor: dotBg, borderColor: dotBorder, color: dotColor }
        }
        className="absolute top-0 -left-12 grid h-9 w-9 place-items-center rounded-full border bg-bg-secondary text-text-muted"
      >
        <DynIcon name={step.icon} className="h-4 w-4" />
      </motion.span>

      <div className="flex items-baseline gap-3">
        <span className="font-display text-[0.75rem] font-bold tracking-[0.16em] text-accent">
          {step.number}
        </span>
        <h3 className="font-display text-[1.25rem] font-bold">{step.title}</h3>
      </div>
      <p className="mt-2.5 max-w-xl text-[0.9375rem] leading-relaxed text-text-secondary">
        {step.description}
      </p>
    </motion.li>
  );
}
