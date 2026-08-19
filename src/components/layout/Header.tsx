'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, useMotionValueEvent, useScroll } from 'motion/react';
import { ChevronDown, Menu } from 'lucide-react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { mainNav, ctaForPath } from '@/config/navigation';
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
  /** Horizontal center of a compact menu, relative to the panel container. */
  const [compactOffset, setCompactOffset] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const pathname = usePathname();
  // v2 §4.1: on /talent/* the CTA becomes "Hire engineers".
  const cta = ctaForPath(pathname);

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

  const openItem = openMenu
    ? mainNav.find((item) => item.label === openMenu && item.groups)
    : undefined;
  const isCompactOpen = Boolean(openItem && openItem.groups && openItem.columns === 1);

  // Keep compact menus (Insights) centered under their trigger while sitting
  // below the full navbar, same vertical rule as Services / Training.
  // When closed, ignore stored offset (avoids setState-in-effect on close).
  const menuOffset = isCompactOpen ? compactOffset : null;

  useLayoutEffect(() => {
    if (!isCompactOpen || !openMenu) return;

    const update = () => {
      const trigger = triggerRefs.current[openMenu];
      const panel = panelRef.current;
      if (!trigger || !panel) return;
      const triggerRect = trigger.getBoundingClientRect();
      const panelRect = panel.getBoundingClientRect();
      setCompactOffset(triggerRect.left + triggerRect.width / 2 - panelRect.left);
    };

    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [isCompactOpen, openMenu, condensed]);

  // Escape closes the open mega menu; clicking outside the nav shell does too.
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

      <header
        className={cn(
          'sticky top-0 z-[40] transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300',
          condensed
            ? 'border-b border-border bg-bg/80 shadow-[0_1px_0_var(--border)] backdrop-blur-xl supports-[backdrop-filter]:bg-bg/70'
            : 'border-b border-border/60 bg-bg'
        )}
      >
        <div ref={navRef} className="relative" onMouseLeave={scheduleClose}>
          <div
            className={cn(
              'mx-auto flex max-w-content items-center gap-6 px-5 transition-[height] duration-300 ease-out sm:px-8 lg:px-12',
              condensed ? 'h-[4.5rem] lg:h-[5.5rem]' : 'h-[5.5rem] lg:h-28'
            )}
          >
            <Link
              href="/"
              className="shrink-0 rounded-md"
              aria-label={`${siteConfig.name}, home`}
              onFocus={closeNow}
            >
              <LogoFull
                on="theme"
                className={cn(
                  'transition-[height] duration-300 ease-out',
                  condensed ? 'h-12 lg:h-[4.25rem]' : 'h-15 lg:h-[5.25rem]'
                )}
              />
            </Link>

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
                            active
                              ? 'text-accent'
                              : 'text-text-secondary hover:text-text-primary'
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
                        ref={(node) => {
                          triggerRefs.current[item.label] = node;
                        }}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={isOpen ? menuId : undefined}
                        aria-haspopup="true"
                        onMouseEnter={() => scheduleOpen(item.label)}
                        onFocus={() => setOpenMenu(item.label)}
                        onClick={() => (isOpen ? closeNow() : setOpenMenu(item.label))}
                        className={cn(
                          'inline-flex h-10 cursor-pointer items-center gap-1 rounded-md px-3.5 text-[0.875rem] font-medium transition-colors duration-200',
                          isOpen
                            ? 'text-accent'
                            : 'text-text-secondary hover:text-text-primary'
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
              <ThemeToggle className="hidden sm:inline-flex" />
              <CtaButton href={cta.href} size="sm" className="hidden md:inline-flex">
                {cta.label}
              </CtaButton>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation"
                aria-expanded={mobileOpen}
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-border text-text-secondary transition-colors hover:border-accent hover:text-accent lg:hidden"
              >
                <Menu className="h-[1.05rem] w-[1.05rem]" />
              </button>
            </div>
          </div>

          {/*
            All mega menus share this slot: below the full navbar height.
            Wide menus span the content width; compact ones (Insights) stay
            small and are centered under their trigger.
          */}
          <div className="pointer-events-none absolute inset-x-0 top-full z-50">
            <div
              ref={panelRef}
              className="relative mx-auto max-w-content px-5 pt-2 sm:px-8 lg:px-12"
            >
              <AnimatePresence mode="wait">
                {openItem?.groups && openMenu ? (
                  <div
                    key={openMenu}
                    className={cn(
                      'pointer-events-auto',
                      openItem.columns === 1 &&
                        'absolute top-0 w-max -translate-x-1/2 pt-2 transition-opacity',
                      openItem.columns === 1 && menuOffset == null && 'opacity-0'
                    )}
                    style={
                      openItem.columns === 1 && menuOffset != null
                        ? { left: menuOffset }
                        : undefined
                    }
                    onMouseEnter={clearTimer}
                  >
                    <MegaMenu
                      id={`megamenu-${openMenu.replace(/\s+/g, '-').toLowerCase()}`}
                      groups={openItem.groups}
                      columns={openItem.columns}
                      onNavigate={closeNow}
                      hubHref={openItem.href}
                      hubLabel={
                        openItem.href === '/services'
                          ? 'View all services'
                          : openItem.href === '/online-training'
                            ? 'View all training'
                            : undefined
                      }
                    />
                  </div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
