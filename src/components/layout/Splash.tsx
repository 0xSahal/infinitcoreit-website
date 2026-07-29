'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useSyncExternalStore } from 'react';
import { LogoMark } from '@/components/ui/Logo';
import { siteConfig } from '@/config/site';

export const SPLASH_KEY = 'icit:splash';
const HOLD_MS = 1200;
const EASE = [0.16, 1, 0.3, 1] as const; // ease-out-expo

/**
 * Inline, render-blocking script. Marks the document before first paint when
 * this session has already seen the splash, so a returning visitor never sees
 * the overlay flash in and out. Mirrors the technique next-themes uses.
 *
 * Kept tiny and dependency-free; it runs before React exists.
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

/** The server never renders the overlay; only a live session can have "not seen it yet". */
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
            transition: { duration: 0.72, ease: EASE },
          }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-navy-deep"
        >
          {/* The same hairline field as the hero, so the reveal feels like one
              continuous surface rather than two screens. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
              backgroundSize: '72px 72px',
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative"
          >
            {/* Forced to the reversed variant: this backdrop is navy in both
                themes, so the theme-following mark would vanish on light. */}
            <LogoMark on="dark" className="h-16 sm:h-20" />
          </motion.div>

          {/* A rule that draws itself over the hold: the progress cue, doubling
              as the brand line beneath the mark. */}
          <div className="relative mt-7 h-px w-40 overflow-hidden bg-white/12">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: HOLD_MS / 1000, ease: 'linear' }}
              className="h-full w-full origin-left bg-accent"
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25, ease: EASE }}
            className="mt-5 font-display text-[0.6875rem] tracking-[0.34em] text-white/45 uppercase"
          >
            {siteConfig.tagline.replace(/\.$/, '')}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
