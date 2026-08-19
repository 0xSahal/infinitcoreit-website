import type { Metadata } from "next";
import { PageHero } from "@/components/pages/PageHero";
import { CtaBand } from "@/components/pages/CtaBand";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CtaButton } from "@/components/ui/CtaButton";
import { careerContent } from "@/data/career";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Career",
  description: careerContent.heroLead,
};

export default function CareerPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={careerContent.heroTitle}
        lead={careerContent.heroLead}
        image={images.career}
        primaryCta={{ label: "Apply via contact", href: "/contact" }}
      />

      <Section className="bg-bg">
        <SectionHeading title="Why InfinitCore" className="mb-12" />
        <div className="grid gap-8 md:grid-cols-3">
          {careerContent.why.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <h3 className="font-display text-[1.125rem] font-semibold text-text-primary">
                {item.title}
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-text-secondary">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-bg-secondary">
        <SectionHeading title="How we work" className="mb-12" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {careerContent.fundamentals.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.04}>
              <div className="border-t border-border pt-5">
                <h3 className="font-display text-[1.0625rem] font-semibold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.875rem] leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-bg">
        <SectionHeading
          title="Open roles"
          intro="Apply through the contact form and mention the role title."
          className="mb-10"
        />
        <div className="space-y-6">
          {careerContent.openings.map((role) => (
            <Reveal key={role.id}>
              <article className="rounded-card border border-border bg-surface p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-display text-[1.375rem] font-bold text-text-primary">
                    {role.title}
                  </h3>
                  <p className="text-[0.8125rem] text-text-muted">
                    {role.type} · {role.locations}
                  </p>
                </div>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-text-secondary">
                  {role.summary}
                </p>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="text-[0.8125rem] font-semibold tracking-wide text-text-primary uppercase">
                      Responsibilities
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {role.responsibilities.map((r) => (
                        <li
                          key={r}
                          className="flex gap-2 text-[0.875rem] text-text-secondary"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[0.8125rem] font-semibold tracking-wide text-text-primary uppercase">
                      Requirements
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {role.requirements.map((r) => (
                        <li
                          key={r}
                          className="flex gap-2 text-[0.875rem] text-text-secondary"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-8">
                  <CtaButton href="/contact">Apply for this role</CtaButton>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Do not see a fit?"
        intro="Send a note anyway. Strong people often shape the next opening."
        primaryLabel="Get in touch"
      />
    </>
  );
}
