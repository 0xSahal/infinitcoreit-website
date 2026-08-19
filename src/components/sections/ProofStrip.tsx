import { Container } from '@/components/ui/Container';
import { CountUp } from '@/components/ui/CountUp';
import { RevealGroup, revealItem } from '@/components/ui/Reveal';
import { StatItem } from './StatItem';
import { stats } from '@/data/stats';

/**
 * v2 §03. Three figures, confirmed real by the client.
 *
 * If any of these stops being defensible, delete the entry from
 * src/data/stats.ts. v2 is explicit that a missing strip costs nothing and a
 * fabricated one is the kind of thing a prospective client checks.
 */
export function ProofStrip() {
  if (stats.length === 0) return null;

  return (
    <section className="border-y border-border bg-bg-secondary py-14">
      <Container>
        <RevealGroup className="grid gap-x-10 gap-y-10 sm:grid-cols-3">
          {stats.map((stat) => (
            <StatItem key={stat.label} variants={revealItem}>
              <p className="font-display text-[clamp(2.25rem,4.5vw,3.25rem)] leading-none font-semibold text-text-primary">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 font-mono text-[0.8125rem] tracking-[0.1em] text-text-muted uppercase">
                {stat.label}
              </p>
            </StatItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
