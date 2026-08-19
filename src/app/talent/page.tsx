import type { Metadata } from "next";
import { PillarLanding } from "@/components/pages/PillarLanding";
import { talentPages } from "@/data/talentPages";

export const metadata: Metadata = {
  title: "Talent",
  description:
    "Contract staffing, contract-to-hire, permanent placement and dedicated teams. Engineers screened by engineers, shortlisted within five working days.",
};

export default function TalentHubPage() {
  return (
    <PillarLanding
      eyebrow="Staff"
      title="Engineers, ready to start"
      lead="You need people. We source, screen, and place engineers who contribute from week one. Four ways to engage, and a screened shortlist within five working days."
      image="staffing"
      pages={talentPages}
      geography="India, expanding globally"
      ctaLabel="Hire engineers"
      ctaHref="/contact?enquiry=hiring"
      ctaBandTitle="Tell us who you need"
      ctaBandIntro="Skills, seniority, budget and start date. You get a screened shortlist within five working days."
    />
  );
}
