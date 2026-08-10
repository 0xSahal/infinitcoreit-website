import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { CtaButton } from '@/components/ui/CtaButton';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

type Cta = {
  label: string;
  href: string;
  variant?: 'primary' | 'secondary' | 'onDark';
};

type Props = {
  title: string;
  lead: string;
  eyebrow?: string;
  image?: { src: string; alt: string };
  primaryCta?: Cta;
  secondaryCta?: Cta;
  className?: string;
};

/**
 * Inner-page hero. Light theme uses a light wash and dark type; dark theme
 * keeps the navy photographic grade and light type.
 */
export function PageHero({
  title,
  lead,
  eyebrow,
  image,
  primaryCta,
  secondaryCta,
  className,
}: Props) {
  return (
    <section
      className={cn(
        'relative isolate overflow-hidden bg-bg text-text-primary dark:bg-navy-deep dark:text-on-navy',
        className
      )}
    >
      {image && (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image
            src={image.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-[1.08] saturate-[0.8]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(105deg,rgb(255_255_255/0.96)_0%,rgb(255_255_255/0.9)_42%,rgb(255_255_255/0.62)_68%,rgb(255_255_255/0.28)_100%)] dark:bg-[linear-gradient(105deg,rgb(7_12_28/0.97)_0%,rgb(7_12_28/0.92)_42%,rgb(7_12_28/0.7)_68%,rgb(7_12_28/0.45)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(255_255_255/0.4)_0%,transparent_40%,rgb(255_255_255/0.88)_100%)] dark:bg-[linear-gradient(to_bottom,rgb(7_12_28/0.35)_0%,transparent_40%,rgb(7_12_28/0.85)_100%)]" />
        </div>
      )}

      <Container className="relative py-16 md:py-20 lg:py-28">
        <div className="max-w-3xl">
          {eyebrow && (
            <Reveal>
              <p className="mb-4 text-[0.8125rem] font-medium tracking-wide text-accent dark:text-accent-on-navy">
                {eyebrow}
              </p>
            </Reveal>
          )}
          <Reveal delay={eyebrow ? 0.06 : 0}>
            <h1 className="font-display text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.08] font-bold tracking-[-0.02em] text-text-primary dark:text-white">
              {title}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-text-secondary md:text-[1.125rem] dark:text-white/72">
              {lead}
            </p>
          </Reveal>
          {(primaryCta || secondaryCta) && (
            <Reveal delay={0.16}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {primaryCta && (
                  <CtaButton href={primaryCta.href} variant={primaryCta.variant ?? 'primary'} size="md">
                    {primaryCta.label}
                  </CtaButton>
                )}
                {secondaryCta && (
                  <CtaButton
                    href={secondaryCta.href}
                    variant={secondaryCta.variant ?? 'secondary'}
                    size="md"
                    withArrow={false}
                    className="dark:border-white/25 dark:bg-white/5 dark:text-on-navy dark:hover:border-white/50 dark:hover:bg-white/10"
                  >
                    {secondaryCta.label}
                  </CtaButton>
                )}
              </div>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
