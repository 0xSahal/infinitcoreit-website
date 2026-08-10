"use client";

import { PageHero } from "@/components/pages/PageHero";
import { CtaBand } from "@/components/pages/CtaBand";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { motion } from "motion/react";
import { Reveal, RevealGroup, revealItem } from "@/components/ui/Reveal";
import { DynIcon } from "@/components/ui/DynIcon";
import type { CoursePage } from "@/data/coursePages";
import { images } from "@/data/images";

const defaultHighlights = [
  {
    title: "Instructor-led",
    description:
      "Live sessions with practitioners, not a slide deck on a loop.",
    icon: "graduation-cap",
  },
  {
    title: "Hands-on projects",
    description: "Build work you can walk through in an interview.",
    icon: "code",
  },
  {
    title: "Flexible batches",
    description: "Schedules that fit candidates already working or studying.",
    icon: "compass",
  },
  {
    title: "Placement support",
    description:
      "Resume, outreach and interview prep when you are ready to hire.",
    icon: "briefcase",
  },
];

export function CourseTemplate({ page }: { page: CoursePage }) {
  const image = images[page.image];
  const highlights =
    page.highlights.length > 0 ? page.highlights : defaultHighlights;

  return (
    <>
      <PageHero
        eyebrow={page.category}
        title={page.title}
        lead={page.summary}
        image={image}
        primaryCta={{ label: "Enquire about this course", href: "/contact" }}
        secondaryCta={{ label: "All training", href: "/online-training" }}
      />

      <Section className="bg-bg">
        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <motion.div
              key={item.title}
              variants={revealItem}
              className="border-t border-border pt-5"
            >
              <span className="grid h-9 w-9 place-items-center rounded-md bg-accent-soft text-accent">
                <DynIcon name={item.icon} className="h-4 w-4" />
              </span>
              <h3 className="mt-3 font-display text-[1.0625rem] font-semibold text-text-primary">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[0.875rem] leading-relaxed text-text-secondary">
                {item.description}
              </p>
            </motion.div>
          ))}
        </RevealGroup>
      </Section>

      <Section className="bg-bg-secondary">
        <SectionHeading
          title="Who this course is for"
          intro={page.audience}
          className="mb-0 max-w-2xl"
        />
      </Section>

      <Section className="bg-bg">
        <SectionHeading
          title="Curriculum"
          intro="Modules map to skills employers are posting for right now."
          className="mb-12"
        />
        <div className="grid gap-4 md:grid-cols-2">
          {page.modules.map((mod, index) => (
            <Reveal key={mod.title} delay={index * 0.04}>
              <div className="rounded-card border border-border bg-surface p-5 sm:p-6">
                <p className="text-[0.75rem] font-semibold tracking-wide text-accent uppercase">
                  Module {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-[1.125rem] font-semibold text-text-primary">
                  {mod.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-text-secondary">
                  {mod.description}
                </p>
                {mod.topics.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {mod.topics.map((topic) => (
                      <li
                        key={topic}
                        className="rounded-md border border-border bg-bg-secondary px-2.5 py-1 text-[0.75rem] text-text-secondary"
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {page.faqs.length > 0 && (
        <Section className="bg-bg-secondary">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading title="Course questions" />
            <Reveal>
              <Accordion items={page.faqs} />
            </Reveal>
          </div>
        </Section>
      )}

      <CtaBand
        title="Ready to join a cohort?"
        intro="Tell us which program you are considering and your timeline. We will confirm the next batch and whether the fit is right."
        primaryLabel="Enquire about training"
        primaryHref="/contact"
        secondaryLabel="View all courses"
        secondaryHref="/online-training"
      />
    </>
  );
}
