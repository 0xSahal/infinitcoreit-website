import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/pages/PageHero";
import { CtaBand } from "@/components/pages/CtaBand";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { faqGroups } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Straight answers on the placement program, employer staffing, training and referrals.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions we get asked"
        lead="If yours is not here, ask it directly. We would rather answer it now than after you have signed something."
        primaryCta={{ label: "Ask us anything", href: "/contact" }}
      />

      <Section className="bg-bg">
        <div className="space-y-16">
          {faqGroups.map((group) => (
            <div
              key={group.id}
              className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14"
            >
              <SectionHeading title={group.title} />
              <Reveal>
                <Accordion items={group.items} />
              </Reveal>
            </div>
          ))}
        </div>
        <p className="mt-14 text-[0.9375rem] text-text-secondary">
          Still unsure?{" "}
          <Link
            href="/contact"
            className="font-medium text-accent underline-offset-4 hover:underline"
          >
            Book a free consultation
          </Link>
          .
        </p>
      </Section>

      <CtaBand
        title="Get a direct answer"
        intro="Tell us your situation. We will say honestly whether we can help."
      />
    </>
  );
}
