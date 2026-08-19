import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/pages/PageHero";
import { CtaBand } from "@/components/pages/CtaBand";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { DynIcon } from "@/components/ui/DynIcon";
import { trainingGroups } from "@/config/navigation";
import { images } from "@/data/images";
import { stats } from "@/data/stats";

export const metadata: Metadata = {
  title: "Online Training",
  description:
    "Twenty-five instructor-led IT training programs mapped to roles employers are hiring for, from DevOps to Product Management.",
};

export default function OnlineTrainingHubPage() {
  const students = stats.find((s) => s.label.toLowerCase().includes("student"));

  return (
    <>
      <PageHero
        eyebrow="Online Training"
        title="Twenty-five programs mapped to roles that hire"
        lead="Instructor-led, live sessions with recordings afterwards. Curricula revised against real job postings, not a syllabus frozen years ago. Placement support is available when you are ready to interview."
        image={images.training}
        primaryCta={{ label: "Enquire about training", href: "/contact" }}
        secondaryCta={{ label: "View services", href: "/services" }}
      />

      {students && (
        <Section className="bg-bg-secondary">
          <p className="text-center text-[0.9375rem] text-text-secondary">
            <span className="font-display text-[1.75rem] font-bold text-text-primary">
              {students.value}
              {students.suffix}
            </span>{" "}
            students trained through our instructor-led programs.
          </p>
        </Section>
      )}

      <Section className="bg-bg">
        <div className="space-y-14">
          {trainingGroups.map((group) => (
            <div key={group.label}>
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-md bg-accent-soft text-accent">
                  <DynIcon name={group.icon} className="h-4 w-4" />
                </span>
                <h2 className="font-display text-[1.25rem] font-bold text-text-primary">
                  {group.label}
                </h2>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.links.map((link, index) => (
                  <Reveal key={link.href} delay={index * 0.03}>
                    <li>
                      <Link
                        href={link.href}
                        className="group flex items-center justify-between gap-3 rounded-card border border-border bg-surface px-4 py-3.5 transition-colors hover:border-accent"
                      >
                        <span className="font-medium text-text-primary transition-colors group-hover:text-accent">
                          {link.label}
                        </span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Find the right cohort"
        intro="Tell us the role you are targeting and your timeline. We will recommend a program, or tell you if training is not the first step."
        primaryLabel="Enquire about training"
      />
    </>
  );
}
