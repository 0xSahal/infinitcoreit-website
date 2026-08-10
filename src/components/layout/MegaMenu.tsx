'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { NavGroup } from '@/config/navigation';
import { DynIcon } from '@/components/ui/DynIcon';
import { cn } from '@/lib/utils';

const columnClass = {
  1: 'grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
} as const;

export function MegaMenu({
  id,
  groups,
  columns,
  onNavigate,
  hubHref,
  hubLabel,
}: {
  id: string;
  groups: NavGroup[];
  columns: 1 | 2 | 3 | 4;
  onNavigate: () => void;
  hubHref?: string;
  hubLabel?: string;
}) {
  const reduced = useReducedMotion();
  const descriptive = groups.some((g) => g.links.some((l) => l.description));
  const compact = columns === 1;

  return (
    <motion.div
      id={id}
      role="region"
      aria-label="Submenu"
      initial={reduced ? false : { opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? undefined : { opacity: 0, y: -6 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'pointer-events-auto',
        compact ? 'w-[min(20rem,calc(100vw-2.5rem))]' : 'w-full'
      )}
    >
      <div
        className={cn(
          'flex flex-col overflow-hidden rounded-card border border-border bg-surface shadow-lift',
          !compact && 'max-h-[min(36rem,calc(100dvh-8.5rem))]'
        )}
      >
        <div
          data-lenis-prevent
          className={cn(
            'min-h-0 flex-1 overscroll-contain',
            compact ? 'p-4' : 'overflow-y-auto p-5 sm:p-6',
            'grid gap-x-6 gap-y-6',
            columnClass[columns]
          )}
        >
          {groups.map((group) => (
            <div key={group.label} className="min-w-0">
              <div className="mb-3 flex items-center gap-2.5 border-b border-border pb-2.5">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-accent-soft text-accent">
                  <DynIcon name={group.icon} className="h-3.5 w-3.5" />
                </span>
                <span className="font-display text-[0.8125rem] font-bold tracking-wide text-text-primary">
                  {group.label}
                </span>
              </div>

              <ul className="space-y-0.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={onNavigate}
                      className="group/link block rounded-lg px-2.5 py-2 transition-colors duration-150 hover:bg-bg-secondary"
                    >
                      <span className="flex items-center gap-1.5 text-[0.875rem] font-medium text-text-primary transition-colors group-hover/link:text-accent">
                        <span className="min-w-0">{link.label}</span>
                        <ArrowRight
                          className="h-3 w-3 shrink-0 opacity-0 transition-opacity duration-200 group-hover/link:opacity-100"
                          aria-hidden="true"
                        />
                      </span>
                      {descriptive && link.description && (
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

        {hubHref && hubLabel && (
          <div className="shrink-0 border-t border-border bg-bg-secondary px-5 py-3.5 sm:px-6">
            <Link
              href={hubHref}
              onClick={onNavigate}
              className="group/hub inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-accent transition-colors hover:text-accent-strong"
            >
              {hubLabel}
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/hub:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        )}
      </div>
    </motion.div>
  );
}
