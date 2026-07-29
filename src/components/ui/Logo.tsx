import Image from 'next/image';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/config/site';

import markLight from '../../../public/images/logo-mark.png';
import markDark from '../../../public/images/logo-mark-dark.png';
import fullLight from '../../../public/images/logo-full.png';
import fullDark from '../../../public/images/logo-full-dark.png';

/*
 * These are the supplied artwork, not a redraw. `scripts/build-logo-assets.mjs`
 * only removes the white backdrop from the source JPEG; colours, proportions
 * and spacing are untouched.
 *
 * The `-dark` files are the reversed ("on dark") lockup produced by
 * `scripts/build-logo-dark.mjs`. It inverts lightness only, so the hue and the
 * brand blue are identical and just the navy lifts to a pale blue-white. It
 * exists because the original navy measures 1.00:1 against the dark theme
 * background, i.e. literally invisible.
 *
 * Both variants are rendered and toggled with the `dark:` variant rather than
 * read from `useTheme()`. That keeps the markup identical across hydration and
 * avoids a flash of the wrong lockup on first paint.
 */

function ThemedLogoImage({
  light,
  dark,
  alt,
  className,
  priority,
}: {
  light: typeof markLight;
  dark: typeof markDark;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  // No `sizes` on purpose. These render at a fixed CSS size, so letting Next
  // emit a density-based srcset (1x/2x) keeps them sharp on HiDPI screens;
  // a width-based `sizes` would pin everyone to the 1x asset.
  return (
    <>
      <Image
        src={light}
        alt={alt}
        priority={priority}
        className={cn('w-auto dark:hidden', className)}
      />
      <Image
        src={dark}
        alt=""
        aria-hidden="true"
        priority={priority}
        className={cn('hidden w-auto dark:block', className)}
      />
    </>
  );
}

/** The infinity mark on its own. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <ThemedLogoImage
      light={markLight}
      dark={markDark}
      alt={`${siteConfig.name} mark`}
      className={cn('h-9', className)}
      priority
    />
  );
}

/**
 * Horizontal lockup for the header: the real mark beside the name set in the
 * site face, following the logo's own colour split.
 */
export function Logo({
  className,
  markClassName,
  showTagline = false,
}: {
  className?: string;
  markClassName?: string;
  showTagline?: boolean;
}) {
  const { nameParts, tagline } = siteConfig;

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark className={cn('h-8', markClassName)} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[0.95rem] font-extrabold tracking-[0.14em] whitespace-nowrap">
          <span className="text-text-primary">{nameParts.primary}</span>
          <span className="text-accent">{nameParts.accent}</span>
        </span>
        {showTagline && (
          <span className="mt-1.5 text-[0.5rem] font-medium tracking-[0.22em] text-text-muted uppercase">
            {tagline}
          </span>
        )}
      </span>
    </span>
  );
}

/** The complete stacked lockup exactly as supplied. Used where it has room. */
export function LogoFull({ className }: { className?: string }) {
  return (
    <ThemedLogoImage
      light={fullLight}
      dark={fullDark}
      alt={`${siteConfig.name} — ${siteConfig.tagline}`}
      className={cn('h-24', className)}
    />
  );
}
