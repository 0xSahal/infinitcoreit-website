import { cn } from '@/lib/utils';
import { Container } from './Container';
import { Reveal } from './Reveal';

export function Section({
  className,
  children,
  bare = false,
  ...props
}: React.ComponentProps<'section'> & { bare?: boolean }) {
  return (
    <section className={cn('py-20 md:py-28 lg:py-32', className)} {...props}>
      {bare ? children : <Container>{children}</Container>}
    </section>
  );
}

export function SectionHeading({
  title,
  intro,
  align = 'left',
  className,
  children,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-5',
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl',
        className
      )}
    >
      <Reveal>
        <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.1] font-bold">{title}</h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.08}>
          <p className="text-[1.0625rem] leading-relaxed text-text-secondary">{intro}</p>
        </Reveal>
      )}
      {children && <Reveal delay={0.14}>{children}</Reveal>}
    </div>
  );
}
