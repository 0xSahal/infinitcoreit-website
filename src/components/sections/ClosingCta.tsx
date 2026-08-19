import { Container } from '@/components/ui/Container';
import { CoreLine } from '@/components/ui/CoreLine';
import { CtaButton } from '@/components/ui/CtaButton';
import { Reveal } from '@/components/ui/Reveal';
import { closingCta } from '@/data/homepage';

/**
 * v2 §09. Full-bleed navy-900. The core line runs edge to edge behind it,
 * completing the loop it started in the hero.
 */
export function ClosingCta() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-on-navy">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 flex items-center opacity-45"
      >
        <CoreLine variant="band" />
      </div>

      <Container className="relative py-24 md:py-32">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-white">
              {closingCta.title}
            </h2>
            <p className="mt-5 max-w-[46ch] text-[1.0625rem] leading-[1.7] text-on-navy">
              {closingCta.body}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CtaButton href={closingCta.primaryCta.href} size="lg" withArrow={false}>
                {closingCta.primaryCta.label}
              </CtaButton>
              <CtaButton
                href={closingCta.secondaryCta.href}
                variant="onDark"
                size="lg"
                withArrow={false}
              >
                {closingCta.secondaryCta.label}
              </CtaButton>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
