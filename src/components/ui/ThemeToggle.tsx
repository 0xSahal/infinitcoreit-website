'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

/**
 * Both icons are rendered and toggled with CSS rather than gated behind a
 * `mounted` state flag. The server has no idea which theme will resolve, so a
 * state-based guard means a cascading render on every mount; letting the
 * `dark:` variant decide keeps markup identical on both sides of hydration.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      aria-label="Toggle colour theme"
      className={cn(
        'inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full',
        'border border-border text-text-secondary transition-colors duration-200',
        'hover:border-accent hover:text-accent',
        className
      )}
    >
      <Moon className="h-[1.05rem] w-[1.05rem] dark:hidden" aria-hidden="true" />
      <Sun className="hidden h-[1.05rem] w-[1.05rem] dark:block" aria-hidden="true" />
    </button>
  );
}
