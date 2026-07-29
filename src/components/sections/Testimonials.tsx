'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { useState } from 'react';
import { Section, SectionHeading } from '@/components/ui/Section';
import { testimonials } from '@/data/testimonials';
import { cn } from '@/lib/utils';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduced = useReducedMotion();

  if (testimonials.length === 0) return null;

  const active = testimonials[index];

  const go = (step: number) => {
    setDirection(step);
    setIndex((current) => (current + step + testimonials.length) % testimonials.length);
  };

  return (
    <Section id="testimonials" className="bg-bg-secondary">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <SectionHeading
          title="What people say"
          intro="Placements and engagements, in the words of the people on the other side of them."
        />

        <div>
          {/* Clips the +/-24px slide so switching quotes cannot flash a
              horizontal scrollbar on narrow screens. */}
          <div className="relative min-h-[16rem] overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.figure
                key={active.id}
                custom={direction}
                initial={reduced ? false : { opacity: 0, x: direction * 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduced ? undefined : { opacity: 0, x: direction * -24 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <Quote className="h-8 w-8 text-accent/30" aria-hidden="true" />

                <blockquote className="mt-5">
                  <p className="font-display text-[clamp(1.125rem,2.2vw,1.5rem)] leading-snug font-medium text-text-primary">
                    {active.quote}
                  </p>
                </blockquote>

                <figcaption className="mt-7 flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent-soft font-display text-[0.8125rem] font-bold text-accent"
                  >
                    {active.initials}
                  </span>
                  <span>
                    <span className="flex items-center gap-2">
                      <span className="font-display text-[0.9375rem] font-bold">
                        {active.author}
                      </span>
                      {active.isPlaceholder && (
                        <span className="rounded-pill border border-dashed border-accent/50 px-2 py-0.5 text-[0.625rem] font-semibold tracking-[0.1em] text-accent uppercase">
                          Sample
                        </span>
                      )}
                    </span>
                    <span className="block text-[0.8125rem] text-text-muted">{active.role}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center gap-4 border-t border-border pt-6">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-border text-text-secondary transition-colors hover:border-accent hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-border text-text-secondary transition-colors hover:border-accent hover:text-accent"
            >
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="ml-2 flex gap-1.5" role="tablist" aria-label="Choose testimonial">
              {testimonials.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Testimonial ${i + 1}`}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  className={cn(
                    'h-1.5 cursor-pointer rounded-full transition-all duration-300',
                    i === index ? 'w-7 bg-accent' : 'w-1.5 bg-border-strong hover:bg-text-muted'
                  )}
                />
              ))}
            </div>

            <span className="ml-auto text-[0.8125rem] tabular-nums text-text-muted">
              {String(index + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </Section>
  );
}
