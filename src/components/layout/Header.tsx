'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, useMotionValueEvent, useScroll } from 'motion/react';
import { ChevronDown, Menu } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { mainNav, primaryCta } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { LogoFull } from '@/components/ui/Logo';
import { CtaButton } from '@/components/ui/CtaButton';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { AnnouncementBar } from './AnnouncementBar';
import { MegaMenu } from './MegaMenu';
import { MobileNav } from './MobileNav';
import { cn } from '@/lib/utils';

/** Delay before a hovered menu opens/closes, so passing the cursor over the
 *  nav on the way somewhere else does not flash panels open. */
const HOVER_INTENT_MS = 90;
const CLOSE_INTENT_MS = 160;

export function Header() {
  const [condensed, setCondensed] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const timerRef = useRef<number | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (latest) => setCondensed(latest > 24));

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const scheduleOpen = useCallback((label: string) => {
    clearTimer();
    timerRef.current = window.setTimeout(() => setOpenMenu(label), HOVER_INTENT_MS);
  }, []);

  const scheduleClose = useCallback(() => {
    clearTimer();
    timerRef.current = window.setTimeout(() => setOpenMenu(null), CLOSE_INTENT_MS);
  }, []);

  const closeNow = useCallback(() => {
    clearTimer();
    setOpenMenu(null);
  }, []);

  // Nothing closes menus on route change here on purpose: every link inside a
  // mega menu calls onNavigate and every mobile link calls onClose, so the
  // panels are already shut by the time navigation happens. An effect watching
  // `pathname` would just be a second, redundant setState.

  // Escape closes the open mega menu; clicking outside the nav does too.
  useEffect(() => {
    if (!openMenu) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeNow();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) closeNow();
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [openMenu, closeNow]);

  useEffect(() => clearTimer, []);

  return (
    <>
      <AnnouncementBar />

      {/*
        DESIGN RULE: every page opens on a dark band (the navy hero here, and a
        navy PageHeader on inner pages once they exist). That is what lets the
        un-condensed header be styled light-on-dark unconditionally instead of
        sniffing the route. If a page is ever built with a light top section,
        this state needs a variant rather than a one-off override.

        The un-condensed state paints navy rather than going transparent. The
        header is `sticky`, so it occupies layout space instead of overlaying
        the hero; transparent therefore revealed the BODY background, which is
        white on the light theme, and the light-on-dark nav text vanished into
        it. Dark theme only looked right because its body colour happens to sit
        a shade off the hero navy. Painting navy makes the announcement bar,
        the header and the hero one continuous dark block in both themes.
      */}
      <header
        data-over-dark={condensed ? undefined : ''}
        className={cn(
          'group/header sticky top-0 z-[40] transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300',
          condensed
            ? 'border-b border-border bg-bg/80 shadow-[0_1px_0_var(--border)] backdrop-blur-xl supports-[backdrop-filter]:bg-bg/70'
            : 'border-b border-transparent bg-navy-deep'
        )}
      >
        <div
          ref={navRef}
          className="relative mx-auto flex max-w-content items-center gap-6 px-5 sm:px-8 lg:px-12"
          onMouseLeave={scheduleClose}
        >
          {/*
            Height is driven by CSS rather than a motion `animate`, because the
            bar needs to be shorter on phones and motion cannot express a
            responsive target. The stacked lockup needs real height to stay
            readable, so the header is taller than a wordmark-only header would be.
          */}
          <div
            className={cn(
              'flex flex-1 items-center gap-6 transition-[height] duration-300 ease-out',
              condensed ? 'h-[4.5rem] lg:h-[5.5rem]' : 'h-[5.5rem] lg:h-28'
            )}
          >
            <Link
              href="/"
              className="shrink-0 rounded-md"
              aria-label={`${siteConfig.name}, home`}
              onFocus={closeNow}
            >
              {/* The same lockup the footer uses, just scaled. Forced to the
                  reversed variant while the bar sits over the navy hero. */}
              <LogoFull
                on={condensed ? 'theme' : 'dark'}
                className={cn(
                  'transition-[height] duration-300 ease-out',
                  condensed ? 'h-12 lg:h-[4.25rem]' : 'h-15 lg:h-[5.25rem]'
                )}
              />
            </Link>

            {/* Desktop nav */}
            <nav className="ml-auto hidden items-center lg:flex" aria-label="Main">
              <ul className="flex items-center">
                {mainNav.map((item) => {
                  if (!item.groups) {
                    const active = pathname === item.href;
                    return (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onFocus={closeNow}
                          onMouseEnter={scheduleClose}
                          className={cn(
                            'inline-flex h-10 items-center rounded-md px-3.5 text-[0.875rem] font-medium transition-colors duration-200',
                            active ? 'text-accent' : 'text-text-secondary hover:text-text-primary',
                            'group-data-[over-dark]/header:text-white/72 group-data-[over-dark]/header:hover:text-white'
                          )}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  }

                  const isOpen = openMenu === item.label;
                  const menuId = `megamenu-${item.label.replace(/\s+/g, '-').toLowerCase()}`;

                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={isOpen ? menuId : undefined}
                        aria-haspopup="true"
                        onMouseEnter={() => scheduleOpen(item.label)}
                        onFocus={() => setOpenMenu(item.label)}
                        onClick={() => (isOpen ? closeNow() : setOpenMenu(item.label))}
                        className={cn(
                          'inline-flex h-10 cursor-pointer items-center gap-1 rounded-md px-3.5 text-[0.875rem] font-medium transition-colors duration-200',
                          isOpen ? 'text-accent' : 'text-text-secondary hover:text-text-primary',
                          !isOpen &&
                            'group-data-[over-dark]/header:text-white/72 group-data-[over-dark]/header:hover:text-white'
                        )}
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            'h-3.5 w-3.5 transition-transform duration-200',
                            isOpen && 'rotate-180'
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="ml-auto flex items-center gap-2.5 lg:ml-3">
              <ThemeToggle className="hidden group-data-[over-dark]/header:border-white/25 group-data-[over-dark]/header:text-white/80 group-data-[over-dark]/header:hover:border-white group-data-[over-dark]/header:hover:text-white sm:inline-flex" />
              <CtaButton href={primaryCta.href} size="sm" className="hidden md:inline-flex">
                {primaryCta.label}
              </CtaButton>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation"
                aria-expanded={mobileOpen}
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-border text-text-secondary transition-colors group-data-[over-dark]/header:border-white/25 group-data-[over-dark]/header:text-white/80 hover:border-accent hover:text-accent lg:hidden"
              >
                <Menu className="h-[1.05rem] w-[1.05rem]" />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mainNav.map((item) =>
              item.groups && openMenu === item.label ? (
                <div key={item.label} onMouseEnter={clearTimer}>
                  <MegaMenu
                    id={`megamenu-${item.label.replace(/\s+/g, '-').toLowerCase()}`}
                    groups={item.groups}
                    columns={item.columns}
                    onNavigate={closeNow}
                  />
                </div>
              ) : null
            )}
          </AnimatePresence>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
