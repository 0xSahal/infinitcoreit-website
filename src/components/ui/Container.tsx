import { cn } from '@/lib/utils';

/** Centered max-width wrapper. Its mx-auto is what centers the site. */
export function Container({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div className={cn('mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12', className)} {...props}>
      {children}
    </div>
  );
}
