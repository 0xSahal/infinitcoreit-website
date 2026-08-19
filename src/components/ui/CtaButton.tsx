import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'onDark';
type Size = 'sm' | 'md' | 'lg';

const base =
  'group/cta inline-flex items-center justify-center gap-2 rounded-pill font-medium ' +
  'transition-[background-color,color,border-color,box-shadow,transform] duration-200 ' +
  'cursor-pointer whitespace-nowrap disabled:pointer-events-none disabled:opacity-55';

/*
 * Primary fills blue-600 in BOTH themes, per v2 §01, and never `bg-accent`.
 * On dark, --accent is blue-300 (a light blue chosen so link TEXT clears AA);
 * white on that measures 1.8:1. --accent-fill is blue-600, where white
 * measures 5.48:1.
 */
const variants: Record<Variant, string> = {
  primary:
    'bg-accent-fill text-white shadow-[0_1px_2px_rgb(2_8_44/0.12),0_8px_20px_var(--accent-glow)] ' +
    'hover:brightness-110 hover:shadow-[0_2px_4px_rgb(2_8_44/0.14),0_14px_32px_var(--accent-glow)] ' +
    'active:translate-y-px',
  secondary:
    'border border-border-strong bg-surface text-text-primary hover:border-accent hover:text-accent',
  ghost: 'text-text-primary hover:text-accent',
  // v2 §01: "a ghost button with a --mist-200 hairline border"
  onDark:
    'border border-mist-200/40 text-on-navy hover:border-mist-200 hover:bg-mist-200/10',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-[0.8125rem]',
  md: 'h-11 px-5 text-[0.9375rem]',
  lg: 'h-[3.25rem] px-7 text-[1rem]',
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  withArrow?: boolean;
  external?: boolean;
};

export function CtaButton({
  href,
  children,
  variant = 'primary',
  size = 'md',
  className,
  withArrow = true,
  external = false,
}: Props) {
  const content = (
    <>
      {children}
      {withArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  const classes = cn(base, variants[variant], sizes[size], className);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
