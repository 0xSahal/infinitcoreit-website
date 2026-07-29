import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { CtaButton } from '@/components/ui/CtaButton';

const steps = [
  {
    number: '01',
    title: 'Refer a friend',
    body: 'Share our services with someone in your network on OPT, STEM OPT or H1B.',
  },
  {
    number: '02',
    title: 'They enroll',
    body: 'Your referral signs up for the program and completes the enrollment process.',
  },
  {
    number: '03',
    title: 'You get paid',
    body: 'You receive a referral bonus. There is no cap on how many people you can refer.',
  },
];

export function Referral() {
  return (
    <section className="bg-bg py-20 md:py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-card bg-navy-deep px-7 py-14 text-on-navy sm:px-12 lg:px-16">
            <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-[0.07]" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-20 h-[26rem] w-[26rem] rounded-full blur-3xl"
              style={{
                background: 'radial-gradient(circle, rgb(59 130 255 / 0.28), transparent 68%)',
              }}
            />

            <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div>
                <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight font-extrabold text-white">
                  Know someone job hunting? Get paid for the introduction.
                </h2>
                <p className="mt-5 max-w-md text-[1rem] leading-relaxed text-white/65">
                  Expand your professional network while earning a bonus for every candidate who
                  enrolls through you.
                </p>
                <div className="mt-8">
                  <CtaButton href="/services/referral-program" variant="onDark" size="lg">
                    See the referral program
                  </CtaButton>
                </div>
              </div>

              <ol className="grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-3">
                {steps.map((step) => (
                  <li key={step.number} className="bg-navy-deep p-6">
                    <span className="font-display text-[0.75rem] font-bold tracking-[0.16em] text-accent">
                      {step.number}
                    </span>
                    <h3 className="mt-3 font-display text-[1.0625rem] font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[0.875rem] leading-relaxed text-white/60">
                      {step.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
