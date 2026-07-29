'use client';

import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { mainNav, primaryCta } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { LogoFull } from '@/components/ui/Logo';
import { CtaButton } from '@/components/ui/CtaButton';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { cn } from '@/lib/utils';

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Lock body scroll, close on Escape, and trap focus inside the drawer.
  useEffect(() => {
    if (!open) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    // Move focus into the drawer once it is on screen.
    const timer = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>('button, a')?.focus();
    }, 60);

    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(timer);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy-deep/60 backdrop-blur-sm"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={reduced ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={reduced ? undefined : { x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="absolute inset-y-0 right-0 flex w-[min(24rem,92vw)] flex-col bg-bg shadow-lift"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <LogoFull className="h-[3.25rem]" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation"
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-border text-text-secondary transition-colors hover:border-accent hover:text-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto overscroll-contain px-5 py-4" data-lenis-prevent>
              <ul className="divide-y divide-border">
                {mainNav.map((item) => {
                  if (!item.groups) {
                    return (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="block py-3.5 font-display text-[1.0625rem] font-semibold text-text-primary transition-colors hover:text-accent"
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  }

                  const isOpen = expanded === item.label;
                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpanded(isOpen ? null : item.label)}
                        className="flex w-full cursor-pointer items-center justify-between py-3.5 text-left font-display text-[1.0625rem] font-semibold text-text-primary transition-colors hover:text-accent"
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 text-text-muted transition-transform duration-300',
                            isOpen && 'rotate-180 text-accent'
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={reduced ? false : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={reduced ? undefined : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-4 pb-4">
                              {item.groups.map((group) => (
                                <div key={group.label}>
                                  <p className="mb-1.5 text-[0.6875rem] font-semibold tracking-[0.12em] text-text-muted uppercase">
                                    {group.label}
                                  </p>
                                  <ul className="space-y-0.5 border-l border-border pl-3.5">
                                    {group.links.map((link) => (
                                      <li key={link.href}>
                                        <Link
                                          href={link.href}
                                          onClick={onClose}
                                          className="block py-1.5 text-[0.875rem] text-text-secondary transition-colors hover:text-accent"
                                        >
                                          {link.label}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-3 border-t border-border px-5 py-4">
              <CtaButton href={primaryCta.href} size="md" className="flex-1">
                {primaryCta.label}
              </CtaButton>
              <ThemeToggle />
            </div>
            <p className="px-5 pb-4 text-[0.6875rem] tracking-[0.16em] text-text-muted uppercase">
              {siteConfig.tagline}
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
