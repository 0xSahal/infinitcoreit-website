import { cn } from '@/lib/utils';
import { siteConfig } from '@/config/site';

/**
 * The InfinitCore mark, rebuilt as vector geometry from
 * public/images/logo-reference.jpeg.
 *
 * The supplied file is a JPEG on solid white, which would sit in a white box on
 * the dark theme. Drawing it instead means it recolors with the theme, stays
 * sharp at any size, and costs no network request.
 *
 * Two interlocking hexagonal loops forming an infinity, plus the floating
 * diamond above the crossing point.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 76"
      fill="none"
      aria-hidden="true"
      className={cn('h-9 w-auto', className)}
    >
      <defs>
        <linearGradient id="ic-mark" x1="6" y1="70" x2="114" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--navy)" />
          <stop offset="52%" stopColor="var(--accent-strong)" />
          <stop offset="100%" stopColor="var(--accent)" />
        </linearGradient>
        <linearGradient id="ic-diamond" x1="52" y1="0" x2="70" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--accent-strong)" />
          <stop offset="100%" stopColor="var(--accent)" />
        </linearGradient>
      </defs>

      {/* Left hexagonal loop, opening toward the crossing */}
      <path
        d="M45.5 26.5 L33 19 A6 6 0 0 0 27 19 L9.5 29.5 A6 6 0 0 0 6.5 34.7 L6.5 55.3 A6 6 0 0 0 9.5 60.5 L27 70.7 A6 6 0 0 0 33 70.7 L50.5 60.5 A6 6 0 0 0 53.5 55.3 L53.5 45"
        stroke="url(#ic-mark)"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right hexagonal loop, mirrored */}
      <path
        d="M74.5 49.5 L87 57 A6 6 0 0 0 93 57 L110.5 46.5 A6 6 0 0 0 113.5 41.3 L113.5 20.7 A6 6 0 0 0 110.5 15.5 L93 5.3 A6 6 0 0 0 87 5.3 L69.5 15.5 A6 6 0 0 0 66.5 20.7 L66.5 31"
        stroke="url(#ic-mark)"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* The diagonal that ties both loops into an infinity */}
      <path
        d="M26 62 L94 14"
        stroke="url(#ic-mark)"
        strokeWidth="11"
        strokeLinecap="round"
      />
      {/* Floating diamond */}
      <rect
        x="60.5"
        y="0.7"
        width="15"
        height="15"
        rx="3"
        transform="rotate(45 68 8.2)"
        fill="url(#ic-diamond)"
      />
    </svg>
  );
}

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
      <LogoMark className={cn('h-8 w-auto shrink-0', markClassName)} />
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
