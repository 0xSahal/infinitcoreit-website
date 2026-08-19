import { PageHero } from "@/components/pages/PageHero";
import { Section } from "@/components/ui/Section";
import { CtaButton } from "@/components/ui/CtaButton";

export default function NotFound() {
  return (
    <>
      <PageHero
        title="Page not found"
        lead="That URL does not match anything on this site. Head home, or pick up one of the two pillars below."
        primaryCta={{ label: "Go home", href: "/" }}
        secondaryCta={{ label: "Contact us", href: "/contact" }}
      />
      <Section className="bg-bg">
        <div className="flex flex-wrap gap-3">
          <CtaButton href="/services" variant="secondary">
            Services
          </CtaButton>
          <CtaButton href="/talent" variant="secondary">
            Talent
          </CtaButton>
          <CtaButton href="/work" variant="secondary">
            Work
          </CtaButton>
        </div>
      </Section>
    </>
  );
}
