import { Container } from '@/components/ui/Container';
import { CountUp } from '@/components/ui/CountUp';
import { RevealGroup, revealItem } from '@/components/ui/Reveal';
import { StatItem } from './StatItem';
import { stats } from '@/data/stats';

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-bg-secondary py-20 text-text-primary md:py-24 dark:bg-navy-deep dark:text-on-navy">
      <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-[0.04] dark:opacity-[0.06]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[30rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(ellipse, var(--accent-glow), transparent 70%)' }}
      />

      <Container className="relative">
        <RevealGroup className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatItem key={stat.label} variants={revealItem}>
              <p className="font-display text-[clamp(2.5rem,5vw,3.5rem)] leading-none font-extrabold text-text-primary dark:text-white">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 font-display text-[0.9375rem] font-semibold text-text-primary dark:text-white">
                {stat.label}
              </p>
              <p className="mt-1 text-[0.8125rem] leading-snug text-text-muted dark:text-white/55">
                {stat.detail}
              </p>
            </StatItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
