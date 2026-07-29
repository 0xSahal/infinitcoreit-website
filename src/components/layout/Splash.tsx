'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useSyncExternalStore } from 'react';
import { LogoFull } from '@/components/ui/Logo';

export const SPLASH_KEY = 'icit:splash';
const HOLD_MS = 1250;
const EASE = [0.16, 1, 0.3, 1] as const; // ease-out-expo

/**
 * Inline, render-blocking script. Marks the document before first paint when
 * this session has already seen the splash, so a returning visitor never sees
 * the overlay flash in and out. Mirrors the technique next-themes uses.
 */
export function SplashScript() {
  const js = `try{if(sessionStorage.getItem('${SPLASH_KEY}'))document.documentElement.setAttribute('data-splash','seen')}catch(e){}`;
  return <script dangerouslySetInnerHTML={{ __html: js }} />;
}

/*
 * sessionStorage is an external store, so it is read through
 * useSyncExternalStore rather than copied into state inside an effect. That
 * gives the correct server snapshot (never show) without a hydration mismatch,
 * and avoids the cascading render an effect-plus-setState would cause.
 */
let dismissed = false;
let initialised = false;
const listeners = new Set<() => void>();

function ensureInitialised() {
  if (initialised) return;
  initialised = true;
  try {
    dismissed = Boolean(sessionStorage.getItem(SPLASH_KEY));
  } catch {
    dismissed = false; // private mode: show it, and show it again next load
  }
}

const subscribe = (onChange: () => void) => {
  listeners.add(onChange);
  return () => void listeners.delete(onChange);
};

const getSnapshot = () => {
  ensureInitialised();
  return !dismissed;
};

/** The server never renders the overlay; only a live session can be "unseen". */
const getServerSnapshot = () => false;

export function dismissSplash() {
  if (dismissed) return;
  dismissed = true;
  initialised = true;
  try {
    sessionStorage.setItem(SPLASH_KEY, '1');
  } catch {
    /* ignore */
  }
  document.documentElement.setAttribute('data-splash', 'seen');
  listeners.forEach((listener) => listener());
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
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={`pointer-events-none absolute bg-white/12 ${className}`}
    />
  );
}

export function Splash() {
  const reduced = useReducedMotion();
  const showing = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const open = showing && !reduced;

  useEffect(() => {
    if (!open) return;

    const timer = window.setTimeout(dismissSplash, HOLD_MS);

    // Any intent to interact skips it. Scroll listeners are passive so they
    // never block the gesture.
    const skip = () => {
      window.clearTimeout(timer);
      dismissSplash();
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
  }, [open]);

  // Reduced motion means no splash at all, not a shorter one.
  if (reduced) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-splash-overlay=""
          // Decoration over the top of the real page, which is already rendered
          // and readable to assistive tech underneath.
          aria-hidden="true"
          initial={{ opacity: 1 }}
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

          {/* Inset frame. Four rules drawing out from their centres. */}
          <FrameRule className="top-6 right-6 left-6 h-px origin-center sm:top-9 sm:right-9 sm:left-9" axis="x" delay={0.06} />
          <FrameRule className="right-6 bottom-6 left-6 h-px origin-center sm:right-9 sm:bottom-9 sm:left-9" axis="x" delay={0.06} />
          <FrameRule className="top-6 bottom-6 left-6 w-px origin-center sm:top-9 sm:bottom-9 sm:left-9" axis="y" delay={0.14} />
          <FrameRule className="top-6 right-6 bottom-6 w-px origin-center sm:top-9 sm:right-9 sm:bottom-9" axis="y" delay={0.14} />

          {/* Content, lifting away as the panel wipes up. */}
          <motion.div
            exit={{ y: -26, opacity: 0, transition: { duration: 0.5, ease: EASE } }}
            className="absolute inset-0 flex flex-col items-center justify-center px-8"
          >
            {/*
              The lockup is revealed by a clip wipe rather than a fade, then a
              single specular sweep passes across it. The sweep suits artwork
              that is already a metal-like gradient, and it is the one moment
              of flourish the whole site allows itself.
            */}
            <div className="relative overflow-hidden">
              <motion.div
                initial={{ clipPath: 'inset(100% 0% 0% 0%)', y: 18 }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', y: 0 }}
                transition={{ duration: 1, delay: 0.1, ease: EASE }}
              >
                <LogoFull on="dark" className="h-24 sm:h-32 lg:h-36" />
              </motion.div>

              <motion.span
                aria-hidden="true"
                initial={{ x: '-140%' }}
                animate={{ x: '140%' }}
                transition={{ duration: 1.15, delay: 0.42, ease: [0.4, 0, 0.2, 1] }}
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

          {/* Skip affordance. Small, honest, and the interaction it describes
              is already wired to pointer, key, wheel and touch. */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7, ease: EASE }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            className="absolute inset-x-0 bottom-12 text-center text-[0.6875rem] tracking-[0.28em] text-white/35 uppercase sm:bottom-16"
          >
            Click anywhere to skip
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
