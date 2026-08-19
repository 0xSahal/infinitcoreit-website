import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'onDark';
type Size = 'sm' | 'md' | 'lg';

const base =
  'group/cta inline-flex items-center justify-center gap-2 rounded-pill font-medium ' +
  'transition-[background-color,color,border-color,box-shadow,transform] duration-200 ' +
  'cursor-pointer whitespace-nowrap disabled:pointer-events-none disabled:opacity-55';

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-on-accent shadow-[0_1px_2px_rgb(11_21_51/0.12),0_8px_20px_var(--accent-glow)] ' +
    'hover:bg-accent-strong hover:shadow-[0_2px_4px_rgb(11_21_51/0.14),0_14px_32px_var(--accent-glow)] ' +
    'active:translate-y-px',
  secondary:
    'border border-border-strong bg-surface text-text-primary hover:border-accent hover:text-accent',
  ghost: 'text-text-primary hover:text-accent',
  onDark:
    'border border-white/25 bg-white/5 text-on-navy backdrop-blur-sm hover:border-white/50 hover:bg-white/10',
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
