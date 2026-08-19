"use client";

import { PageHero } from "@/components/pages/PageHero";
import { CtaBand } from "@/components/pages/CtaBand";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { motion } from "motion/react";
import { Reveal, RevealGroup, revealItem } from "@/components/ui/Reveal";
import { DynIcon } from "@/components/ui/DynIcon";
import type { ServicePage } from "@/data/servicePages";
import { images } from "@/data/images";

export function ServiceTemplate({ page }: { page: ServicePage }) {
  const image = images[page.image];

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        lead={page.summary}
        image={image}
        primaryCta={{
          label: page.ctaLabel ?? "Talk to us",
          href: page.ctaHref ?? "/contact",
        }}
        secondaryCta={{
          label: page.indexLabel ?? "All services",
          href: page.indexHref ?? "/services",
        }}
      />

      <Section className="bg-bg">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading title="Who this is for" intro={page.audience} />
          <Reveal>
            <ul className="space-y-3">
              {page.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-3 border-b border-border py-3 text-[0.9375rem] text-text-secondary last:border-0"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  {outcome}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {page.highlights.length > 0 && (
        <Section className="bg-bg-secondary">
          <SectionHeading title="What you get" className="mb-12" />
          <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {page.highlights.map((item) => (
              <motion.div
                key={item.title}
                variants={revealItem}
                className="rounded-card border border-border bg-surface p-6"
              >
                <span className="grid h-10 w-10 place-items-center rounded-md bg-accent-soft text-accent">
                  <DynIcon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-[1.125rem] font-semibold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </RevealGroup>
        </Section>
      )}

      {page.steps.length > 0 && (
        <Section className="bg-bg">
          <SectionHeading title="How we work" className="mb-12" />
          <ol className="grid gap-6 md:grid-cols-2">
            {page.steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.05}>
                <li className="flex gap-4">
                  <span className="font-display text-[1.25rem] font-bold text-accent tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.125rem] font-semibold text-text-primary">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-text-secondary">
                      {step.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </Section>
      )}

      {page.faqs.length > 0 && (
        <Section className="bg-bg-secondary">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading title="Common questions" />
            <Reveal>
              <Accordion items={page.faqs} />
            </Reveal>
          </div>
        </Section>
      )}

      <CtaBand
        title={page.ctaBandTitle ?? "Ready to talk through the brief?"}
        intro={
          page.ctaBandIntro ??
          "Tell us what you need. We will reply within one business day with an honest read on whether we are the right fit."
        }
        primaryHref={page.ctaHref ?? "/contact"}
        primaryLabel={page.ctaLabel ?? "Book a consultation"}
      />
    </>
  );
}
