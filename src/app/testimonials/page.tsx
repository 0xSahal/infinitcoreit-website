import type { Metadata } from "next";
import { PageHero } from "@/components/pages/PageHero";
import { CtaBand } from "@/components/pages/CtaBand";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Client Testimonials",
  description:
    "What candidates and clients say about working with INFINITCORE IT.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="What people say"
        lead="Words from candidates, hiring managers, and graduates."
        primaryCta={{ label: "Work with us", href: "/contact" }}
      />

      <Section className="bg-bg">
        <SectionHeading title="In their words" className="mb-12" />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.06}>
              <blockquote className="flex h-full flex-col rounded-card border border-border bg-surface p-6">
                <p className="flex-1 text-[0.9375rem] leading-relaxed text-text-secondary">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 place-items-center rounded-full bg-accent-soft font-display text-[0.8125rem] font-bold text-accent"
                  >
                    {t.initials}
                  </span>
                  <div>
                    <cite className="not-italic font-medium text-text-primary">
                      {t.author}
                    </cite>
                    <p className="text-[0.8125rem] text-text-muted">{t.role}</p>
                  </div>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Ready to write the next one?"
        intro="Candidates and employers, start with a conversation."
      />
    </>
  );
}
