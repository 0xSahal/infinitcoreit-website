import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/pages/PageHero";
import { CtaBand } from "@/components/pages/CtaBand";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { DynIcon } from "@/components/ui/DynIcon";
import { serviceGroups } from "@/config/navigation";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Services",
  description:
    "IT staffing across the US and Canada, software development, QA, cloud/DevOps, candidate tools and referral program.",
};

export default function ServicesHubPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Staffing, software, QA and cloud, built for outcomes"
        lead="Whether you are hiring, shipping, or preparing a candidate for the market, pick a lane. Every service page is specific about what we do and what we will not pretend to guarantee."
        image={images.employers}
        primaryCta={{ label: "Book a consultation", href: "/contact" }}
        secondaryCta={{ label: "View training", href: "/online-training" }}
      />

      <Section className="bg-bg">
        <div className="space-y-16">
          {serviceGroups.map((group) => (
            <div key={group.label}>
              <div className="mb-6 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-md bg-accent-soft text-accent">
                  <DynIcon name={group.icon} className="h-4 w-4" />
                </span>
                <h2 className="font-display text-[1.25rem] font-bold text-text-primary">
                  {group.label}
                </h2>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.links.map((link, index) => (
                  <Reveal key={link.href} delay={index * 0.04}>
                    <li>
                      <Link
                        href={link.href}
                        className="group flex h-full flex-col rounded-card border border-border bg-surface p-5 transition-colors hover:border-accent"
                      >
                        <span className="font-display text-[1.0625rem] font-semibold text-text-primary transition-colors group-hover:text-accent">
                          {link.label}
                        </span>
                        {link.description && (
                          <span className="mt-2 flex-1 text-[0.875rem] leading-relaxed text-text-secondary">
                            {link.description}
                          </span>
                        )}
                        <span className="mt-4 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-accent">
                          Learn more
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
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
        title="Not sure which service fits?"
        intro="Tell us the role, the project, or the outcome you need. We will point you at the right lane, or say if we are not the right firm."
      />
    </>
  );
}
