import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

/**
 * v2 §08. One featured case study, image left, copy right.
 *
 * No case study is cleared for publication yet, so this renders as a marked
 * placeholder. v2: "Never ship a fake case study." If nothing is cleared by
 * launch, delete this section from src/app/page.tsx rather than inventing one.
 */
export function WorkTeaser() {
  return (
    <Section id="work" className="bg-bg-secondary">
      <Reveal>
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-14">
          <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-dashed border-border-strong bg-surface p-8 text-center">
            <p className="max-w-[28ch] font-mono text-[0.75rem] leading-relaxed tracking-[0.08em] text-text-muted uppercase">
              Case study image
              <span className="mt-2 block text-accent">Awaiting client clearance</span>
            </p>
          </div>

          <div>
            <p className="font-mono text-[0.75rem] tracking-[0.14em] text-text-muted uppercase">
              Selected work
            </p>
            <h2 className="mt-5 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-text-primary">
              The first case study goes here
            </h2>
            <p className="mt-4 max-w-[46ch] text-[1rem] leading-[1.7] text-text-secondary">
              One project, told properly: the problem, what we built, and what changed for the
              client afterwards. Nothing goes on this page until the client has cleared it in
              writing.
            </p>
            <Link
              href="/work"
              className="group mt-8 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-accent"
            >
              See our work
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
