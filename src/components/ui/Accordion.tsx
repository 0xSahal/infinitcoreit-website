'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { useId, useState } from 'react';
import { cn } from '@/lib/utils';

export type AccordionEntry = { question: string; answer: string };

export function Accordion({
  items,
  className,
}: {
  items: AccordionEntry[];
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);
  const reduced = useReducedMotion();
  const baseId = useId();

  return (
    <div className={cn('divide-y divide-border border-y border-border', className)}>
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="group flex w-full cursor-pointer items-start justify-between gap-4 py-5 text-left sm:gap-6"
              >
                {/* min-w-0 so a long question wraps instead of forcing the row
                    wider than its container on narrow screens. */}
                <span
                  className={cn(
                    'min-w-0 font-display text-[1.0625rem] font-semibold transition-colors duration-200',
                    isOpen ? 'text-accent' : 'text-text-primary group-hover:text-accent'
                  )}
                >
                  {item.question}
                </span>
                <span
                  className={cn(
                    'mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300',
                    isOpen
                      ? 'rotate-45 border-accent bg-accent text-on-accent'
                      : 'border-border text-text-muted group-hover:border-accent group-hover:text-accent'
                  )}
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pr-12 pb-6 text-[0.9375rem] leading-relaxed text-text-secondary">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
