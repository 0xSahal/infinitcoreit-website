import type { Metadata } from "next";
import { PageHero } from "@/components/pages/PageHero";
import { CtaBand } from "@/components/pages/CtaBand";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects from the Infinit Core IT team. Case studies are published once the client has cleared them.",
};

/**
 * v2 §4.2: case studies index, placeholder until real work is cleared.
 *
 * Nothing goes on this page without written client clearance. v2 is explicit:
 * never ship a fake case study. Detail pages at /work/[slug] land in Phase 2
 * alongside the first cleared project.
 */
export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title="Selected work"
        lead="We publish a project once the client has cleared it in writing. That takes longer than filling this page would, and it means everything here is real."
        image={images.workspace}
        primaryCta={{ label: "Start a project", href: "/contact" }}
        secondaryCta={{ label: "Explore services", href: "/services" }}
      />

      <Section className="bg-bg">
        <Reveal>
          <div className="rounded-xl border border-dashed border-border-strong bg-surface p-10 text-center sm:p-16">
            <p className="font-mono text-[0.75rem] tracking-[0.14em] text-text-muted uppercase">
              Awaiting client clearance
            </p>
            <h2 className="mx-auto mt-5 max-w-[26ch] font-display text-[clamp(1.5rem,3vw,2rem)] leading-tight font-semibold text-text-primary">
              The first case studies are being cleared for publication
            </h2>
            <p className="mx-auto mt-4 max-w-[52ch] text-[0.9375rem] leading-relaxed text-text-secondary">
              If you want to see relevant work before you commit, ask us. We can walk you through
              what we have built and put you in touch with a reference.
            </p>
          </div>
        </Reveal>
      </Section>

      <CtaBand
        title="Ask about work like yours"
        intro="Tell us the problem and we will show you the closest thing we have built."
        primaryLabel="Start a project"
      />
    </>
  );
}
