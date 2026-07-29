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

    // Any intent to interact skips it. Scroll listeners are passive so they
    // never block the gesture.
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

  // Reduced motion means no splash at all, not a shorter one. globals.css also
  // hides it via media query, which covers the pre-hydration frame.
  if (reduced) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-splash-overlay=""
          // Decoration over the top of the real page, which is already rendered
          // and readable to assistive tech underneath.
          aria-hidden="true"
          initial={false}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.78, ease: EASE },
          }}
          className="fixed inset-0 z-[90] overflow-hidden bg-navy-deep"
        >
          {/* Same hairline field as the hero, so the hand-off reads as one
              continuous surface rather than two screens. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.055]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
              backgroundSize: '72px 72px',
            }}
          />

          {/* Depth behind the lockup, in the brand blue. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgb(59 130 255 / 0.16), transparent 68%)',
            }}
          />

          {/* Inset frame: four rules drawing out from their centres. */}
          <FrameRule className="top-6 right-6 left-6 h-px sm:top-9 sm:right-9 sm:left-9" axis="x" delay={0.04} />
          <FrameRule className="right-6 bottom-6 left-6 h-px sm:right-9 sm:bottom-9 sm:left-9" axis="x" delay={0.04} />
          <FrameRule className="top-6 bottom-6 left-6 w-px sm:top-9 sm:bottom-9 sm:left-9" axis="y" delay={0.12} />
          <FrameRule className="top-6 right-6 bottom-6 w-px sm:top-9 sm:right-9 sm:bottom-9" axis="y" delay={0.12} />

          {/* Content, lifting away as the panel wipes up. */}
          <motion.div
            exit={{ y: -26, opacity: 0, transition: { duration: 0.5, ease: EASE } }}
            className="absolute inset-0 flex flex-col items-center justify-center px-8"
          >
            {/*
              The lockup is revealed by a clip wipe rather than a fade, then a
              single specular sweep passes across it. The artwork is already a
              metal-like gradient, so a travelling highlight suits it.
            */}
            <div className="relative overflow-hidden">
              <motion.div
                initial={{ clipPath: 'inset(100% 0% 0% 0%)', y: 18 }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', y: 0 }}
                transition={{ duration: 0.95, delay: 0.06, ease: EASE }}
              >
                <LogoFull on="dark" className="h-24 sm:h-32 lg:h-36" />
              </motion.div>

              <motion.span
                aria-hidden="true"
                initial={{ x: '-140%' }}
                animate={{ x: '140%' }}
                transition={{ duration: 1.1, delay: 0.38, ease: [0.4, 0, 0.2, 1] }}
                className="pointer-events-none absolute inset-y-0 w-1/3 skew-x-[-18deg] mix-blend-screen"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, rgb(255 255 255 / 0.22), transparent)',
                }}
              />
            </div>

            {/* Progress rule, filling across the hold. */}
            <div className="relative mt-10 h-px w-44 overflow-hidden bg-white/12 sm:w-56">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: HOLD_MS / 1000, ease: 'linear' }}
                className="absolute inset-0 origin-left bg-accent"
              />
            </div>
          </motion.div>

          {/* The affordance is wired to pointer, key, wheel and touch. It now
              matters more, because this runs on every load. */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.5, ease: EASE }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            className="absolute inset-x-0 bottom-12 text-center text-[0.6875rem] tracking-[0.28em] text-white/40 uppercase sm:bottom-16"
          >
            Click anywhere to skip
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Thin rule that draws out from its centre. The "engineered" cue. */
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
      className={`pointer-events-none absolute origin-center bg-white/12 ${className}`}
    />
  );
}
