import type { Metadata } from "next";
import { PillarLanding } from "@/components/pages/PillarLanding";
import { servicePages } from "@/data/servicePages";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Software development, web and digital, quality engineering, cloud and DevOps, and corporate upskilling, delivered by our own team.",
};

export default function ServicesHubPage() {
  return (
    <PillarLanding
      eyebrow="Build"
      title="Software, shipped by us"
      lead="You bring the problem. Our team designs, builds, and ships it, then keeps it running. Five service lines, one delivery team, and the engineers who design a system are the ones who maintain it."
      image="software"
      pages={servicePages}
      geography="US · Canada · UK · Gulf"
      ctaLabel="Start a project"
      ctaHref="/contact"
      ctaBandTitle="Tell us what you're building"
      ctaBandIntro="Send the problem, the constraint and the deadline. We will tell you what it takes."
    />
  );
}
