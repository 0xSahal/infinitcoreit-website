import type { Metadata } from "next";
import { PageHero } from "@/components/pages/PageHero";
import { CtaBand } from "@/components/pages/CtaBand";
import { Prose } from "@/components/pages/Prose";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { aboutContent } from "@/data/about";
import { stats } from "@/data/stats";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "About us",
  description: aboutContent.heroLead,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={aboutContent.heroTitle}
        lead={aboutContent.heroLead}
        image={images.about}
        primaryCta={{ label: "Contact us", href: "/contact" }}
        secondaryCta={{ label: "Our services", href: "/services" }}
      />

      <Section className="bg-bg">
        <SectionHeading title="Our story" className="mb-8" />
        <Reveal>
          <Prose>
            {aboutContent.story.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </Prose>
        </Reveal>
      </Section>

      <Section className="bg-bg-secondary">
        <SectionHeading
          title="By the numbers"
          intro="Client-confirmed figures, not marketing inventions."
          className="mb-12"
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.06}>
              <div className="border-t border-border pt-5">
                <p className="font-display text-[2.5rem] font-bold tracking-tight text-text-primary">
                  {stat.value}
                  {stat.suffix}
                </p>
                <p className="mt-2 font-medium text-text-primary">
                  {stat.label}
                </p>
                <p className="mt-1 text-[0.875rem] text-text-secondary">
                  {stat.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-bg">
        <SectionHeading title="What we stand for" className="mb-12" />
        <div className="grid gap-8 md:grid-cols-2">
          {aboutContent.values.map((value, i) => (
            <Reveal key={value.title} delay={i * 0.05}>
              <h3 className="font-display text-[1.25rem] font-semibold text-text-primary">
                {value.title}
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-text-secondary">
                {value.description}
              </p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-bg-secondary">
        <SectionHeading title="Mission" intro={aboutContent.mission} />
      </Section>

      <CtaBand
        title="Talk to us"
        intro="Whether you are chasing a role or your next hire, start with a conversation."
      />
    </>
  );
}
