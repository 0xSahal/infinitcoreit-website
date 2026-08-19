import type { Metadata } from "next";
import { PageHero } from "@/components/pages/PageHero";
import { CtaBand } from "@/components/pages/CtaBand";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { webinarContent } from "@/data/webinar";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Webinars",
  description: webinarContent.heroLead,
};

export default function WebinarPage() {
  const { featured } = webinarContent;

  return (
    <>
      <PageHero
        eyebrow="Webinars"
        title={webinarContent.heroTitle}
        lead={webinarContent.heroLead}
        image={images.webinar}
        primaryCta={{ label: "Register interest", href: "/contact" }}
      />

      <Section className="bg-bg">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="text-[0.8125rem] font-medium tracking-wide text-accent">
              {featured.dateLabel}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.25rem)] font-bold text-text-primary">
              {featured.title}
            </h2>
            <p className="mt-2 text-[0.875rem] text-text-muted">
              {featured.duration} · {featured.format}
            </p>
            <Reveal>
              <p className="mt-6 text-[1.0625rem] leading-relaxed text-text-secondary">
                {featured.summary}
              </p>
            </Reveal>
            <ul className="mt-8 space-y-3">
              {featured.highlights.map((h) => (
                <li
                  key={h}
                  className="flex gap-3 text-[0.9375rem] text-text-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <Reveal delay={0.08}>
            <div className="rounded-card border border-border bg-bg-secondary p-6 sm:p-8">
              <SectionHeading title="Who should attend" className="mb-6" />
              <ul className="space-y-3">
                {featured.whoFor.map((w) => (
                  <li
                    key={w}
                    className="border-b border-border py-3 text-[0.9375rem] text-text-secondary last:border-0"
                  >
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <CtaBand
        title="Save your seat"
        intro="Register interest through the contact form and mention the webinar title. We will send schedule details."
        primaryLabel="Register interest"
      />
    </>
  );
}
