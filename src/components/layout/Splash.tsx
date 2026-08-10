'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { LogoFull } from '@/components/ui/Logo';

const HOLD_MS = 1250;
const EASE = [0.16, 1, 0.3, 1] as const; // ease-out-expo

/*
 * Shows on EVERY load, by request.
 *
 * That choice forces server-side rendering of the overlay. When it only ran
 * once per session, mounting it after hydration was invisible; on every load
 * the same approach would paint the page first and then drop a panel on top of
 * it, which reads as a glitch. So `open` starts true on both server and client
 * and the overlay is present in the initial HTML.
 *
 * The splash is always light (`data-theme="light"` + light lockup), independent
 * of the user's theme preference.
 *
 * Two consequences are handled deliberately:
 *   - The real page still renders underneath from first paint, so crawlers and
 *     assistive tech are unaffected. The overlay is decoration with
 *     aria-hidden, never a gate on content.
 *   - Because it now ships in the HTML, it must not be able to trap anyone if
 *     JS never runs. globals.css carries a CSS-only failsafe that retires the
 *     overlay a few seconds in, plus a <noscript> rule in the layout.
 */
export function Splash() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (!open || reduced) return;

    const timer = window.setTimeout(() => setOpen(false), HOLD_MS);

    const skip = () => {
      window.clearTimeout(timer);
      setOpen(false);
    };
    window.addEventListener('pointerdown', skip, { once: true });
    window.addEventListener('keydown', skip, { once: true });
    window.addEventListener('wheel', skip, { once: true, passive: true });
    window.addEventListener('touchstart', skip, { once: true, passive: true });

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('wheel', skip);
      window.removeEventListener('touchstart', skip);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, reduced]);

  if (reduced) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-splash-overlay=""
          data-theme="light"
          aria-hidden="true"
          initial={false}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.78, ease: EASE },
          }}
          className="fixed inset-0 z-[90] overflow-hidden bg-bg text-text-primary"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                'linear-gradient(to right, var(--text-primary) 1px, transparent 1px), linear-gradient(to bottom, var(--text-primary) 1px, transparent 1px)',
              backgroundSize: '72px 72px',
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              background: 'radial-gradient(circle, var(--accent-glow), transparent 68%)',
            }}
          />

          <FrameRule className="top-6 right-6 left-6 h-px sm:top-9 sm:right-9 sm:left-9" axis="x" delay={0.04} />
          <FrameRule className="right-6 bottom-6 left-6 h-px sm:right-9 sm:bottom-9 sm:left-9" axis="x" delay={0.04} />
          <FrameRule className="top-6 bottom-6 left-6 w-px sm:top-9 sm:bottom-9 sm:left-9" axis="y" delay={0.12} />
          <FrameRule className="top-6 right-6 bottom-6 w-px sm:top-9 sm:right-9 sm:bottom-9" axis="y" delay={0.12} />

          <motion.div
            exit={{ y: -26, opacity: 0, transition: { duration: 0.5, ease: EASE } }}
            className="absolute inset-0 flex flex-col items-center justify-center px-8"
          >
            <div className="relative overflow-hidden">
              <motion.div
                initial={{ clipPath: 'inset(100% 0% 0% 0%)', y: 18 }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', y: 0 }}
                transition={{ duration: 0.95, delay: 0.06, ease: EASE }}
              >
                <LogoFull on="light" className="h-24 sm:h-32 lg:h-36" />
              </motion.div>

              <motion.span
                aria-hidden="true"
                initial={{ x: '-140%' }}
                animate={{ x: '140%' }}
                transition={{ duration: 1.1, delay: 0.38, ease: [0.4, 0, 0.2, 1] }}
                className="pointer-events-none absolute inset-y-0 w-1/3 skew-x-[-18deg]"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, var(--accent-glow), transparent)',
                }}
              />
            </div>

            <div className="relative mt-10 h-px w-44 overflow-hidden bg-border sm:w-56">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: HOLD_MS / 1000, ease: 'linear' }}
                className="absolute inset-0 origin-left bg-accent"
              />
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.5, ease: EASE }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            className="absolute inset-x-0 bottom-12 text-center text-[0.6875rem] tracking-[0.28em] text-text-muted uppercase sm:bottom-16"
          >
            Click anywhere to skip
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FrameRule({
  className,
  axis,
  delay,
}: {
  className: string;
  axis: 'x' | 'y';
  delay: number;
}) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleX: axis === 'x' ? 0 : 1, scaleY: axis === 'y' ? 0 : 1 }}
      animate={{ scaleX: 1, scaleY: 1 }}
      transition={{ duration: 0.85, delay, ease: EASE }}
      className={`pointer-events-none absolute origin-center bg-border ${className}`}
    />
  );
}
