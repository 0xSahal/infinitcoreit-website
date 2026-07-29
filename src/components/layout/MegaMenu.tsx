'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { NavGroup } from '@/config/navigation';
import { DynIcon } from '@/components/ui/DynIcon';
import { cn } from '@/lib/utils';

const columnClass = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
} as const;

export function MegaMenu({
  id,
  groups,
  columns,
  onNavigate,
}: {
  id: string;
  groups: NavGroup[];
  columns: 2 | 3 | 4;
  onNavigate: () => void;
}) {
  const reduced = useReducedMotion();
  /** Links carry a description only in the Services and Insights menus. */
  const descriptive = groups.some((g) => g.links.some((l) => l.description));

  return (
    <motion.div
      id={id}
      initial={reduced ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? undefined : { opacity: 0, y: -8 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="absolute top-full left-1/2 z-50 w-[min(72rem,calc(100vw-3rem))] -translate-x-1/2 pt-3"
    >
      <div className="overflow-hidden rounded-card border border-border bg-surface shadow-lift">
        <div className={cn('grid gap-x-8 gap-y-7 p-7', columnClass[columns])}>
          {groups.map((group) => (
            <div key={group.label}>
              <div className="mb-3.5 flex items-center gap-2.5 border-b border-border pb-3">
                <span className="grid h-7 w-7 place-items-center rounded-md bg-accent-soft text-accent">
                  <DynIcon name={group.icon} className="h-3.5 w-3.5" />
                </span>
                <span className="font-display text-[0.8125rem] font-bold tracking-wide text-text-primary">
                  {group.label}
                </span>
              </div>

              <ul className={cn('space-y-0.5', !descriptive && 'grid grid-cols-1')}>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={onNavigate}
                      className="group/link block rounded-lg px-2.5 py-2 transition-colors duration-150 hover:bg-bg-secondary"
                    >
                      <span className="flex items-center gap-1.5 text-[0.875rem] font-medium text-text-primary transition-colors group-hover/link:text-accent">
                        {link.label}
                        <ArrowRight
                          className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-200 group-hover/link:translate-x-0 group-hover/link:opacity-100"
                          aria-hidden="true"
                        />
                      </span>
                      {link.description && (
                        <span className="mt-0.5 block text-[0.75rem] leading-snug text-text-muted">
                          {link.description}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
