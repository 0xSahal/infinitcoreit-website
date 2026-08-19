'use client';

import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Section, SectionHeading } from '@/components/ui/Section';
import { DynIcon } from '@/components/ui/DynIcon';
import { trainingGroups } from '@/config/navigation';
import { cn } from '@/lib/utils';

const totalCourses = trainingGroups.reduce((n, g) => n + g.links.length, 0);

export function TrainingPreview() {
  const [active, setActive] = useState(trainingGroups[0].label);
  const reduced = useReducedMotion();

  const current = trainingGroups.find((g) => g.label === active) ?? trainingGroups[0];

  return (
    <Section id="training" className="bg-bg">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          title={`${totalCourses} programs, mapped to roles people are hiring for`}
          intro="Instructor-led and live, with the curriculum revised against real job requirements rather than left to age on a shelf."
          className="md:max-w-2xl"
        />
        <Link
          href="/online-training/devops"
          className="group inline-flex shrink-0 items-center gap-2 text-[0.9375rem] font-semibold text-accent"
        >
          Browse all programs
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>

      {/* Category tabs */}
      <div
        role="tablist"
        aria-label="Training categories"
        className="no-scrollbar mt-12 flex gap-2 overflow-x-auto border-b border-border pb-px"
      >
        {trainingGroups.map((group) => {
          const isActive = group.label === active;
          return (
            <button
              key={group.label}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActive(group.label)}
              className={cn(
                'relative inline-flex shrink-0 cursor-pointer items-center gap-2 px-4 py-3 text-[0.875rem] font-medium whitespace-nowrap transition-colors duration-200',
                isActive ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
              )}
            >
              <DynIcon name={group.icon} className="h-4 w-4" />
              {group.label}
              <span className="text-[0.75rem] text-text-muted">{group.links.length}</span>
              {isActive && (
                <motion.span
                  layoutId="training-tab"
                  className="absolute inset-x-0 -bottom-px h-0.5 bg-accent"
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.ul
          key={current.label}
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 grid gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-2 lg:grid-cols-3"
        >
          {current.links.map((course) => (
            <li key={course.href}>
              <Link
                href={course.href}
                className="group flex h-full items-center justify-between gap-4 bg-surface px-5 py-5 transition-colors duration-200 hover:bg-bg-secondary"
              >
                <span className="font-display text-[0.9375rem] font-semibold text-text-primary transition-colors group-hover:text-accent">
                  {course.label}
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 -translate-x-1 text-text-muted opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:text-accent group-hover:opacity-100"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </Section>
  );
}
