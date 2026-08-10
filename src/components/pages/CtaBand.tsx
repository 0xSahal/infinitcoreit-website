import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CtaButton } from "@/components/ui/CtaButton";

type Props = {
  title: string;
  intro: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CtaBand({
  title,
  intro,
  primaryLabel = "Book a consultation",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
}: Props) {
  return (
    <Section
      className="bg-bg-secondary text-text-primary dark:bg-navy-deep dark:text-on-navy"
      bare
    >
      <div className="mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-[clamp(1.75rem,3.4vw,2.5rem)] leading-[1.1] font-bold text-text-primary dark:text-white">
              {title}
            </h2>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-text-secondary dark:text-white/70">
              {intro}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <CtaButton href={primaryHref} size="lg">
                {primaryLabel}
              </CtaButton>
              {secondaryLabel && secondaryHref && (
                <CtaButton
                  href={secondaryHref}
                  variant="secondary"
                  size="lg"
                  withArrow={false}
                >
                  {secondaryLabel}
                </CtaButton>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
