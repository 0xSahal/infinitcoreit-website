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

/**
 * `on` forces a variant for surfaces whose background does not follow the
 * theme. Prefer `theme` for chrome that follows light/dark. Use `light` or
 * `dark` only on always-forced surfaces (the splash is always light).
 */
type Surface = 'theme' | 'light' | 'dark';

function ThemedLogoImage({
  light,
  dark,
  alt,
  className,
  priority,
  on = 'theme',
}: {
  light: typeof markLight;
  dark: typeof markDark;
  alt: string;
  className?: string;
  priority?: boolean;
  on?: Surface;
}) {
  // No `sizes` on purpose. These render at a fixed CSS size, so letting Next
  // emit a density-based srcset (1x/2x) keeps them sharp on HiDPI screens;
  // a width-based `sizes` would pin everyone to the 1x asset.
  if (on === 'dark') {
    return <Image src={dark} alt={alt} priority={priority} className={cn('w-auto', className)} />;
  }

  if (on === 'light') {
    return <Image src={light} alt={alt} priority={priority} className={cn('w-auto', className)} />;
  }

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
export function LogoMark({ className, on }: { className?: string; on?: Surface }) {
  return (
    <ThemedLogoImage
      light={markLight}
      dark={markDark}
      alt={`${siteConfig.name} mark`}
      className={cn('h-9', className)}
      priority
      on={on}
    />
  );
}

/**
 * The complete stacked lockup exactly as supplied. This is the canonical logo
 * and is used in every location (header, mobile drawer, footer), scaled with
 * CSS. Do not introduce a different lockup for a specific slot; keeping one
 * asset everywhere is deliberate.
 */
export function LogoFull({ className, on }: { className?: string; on?: Surface }) {
  return (
    <ThemedLogoImage
      light={fullLight}
      dark={fullDark}
      alt={`${siteConfig.name}, ${siteConfig.tagline}`}
      className={cn('h-24', className)}
      on={on}
    />
  );
}
