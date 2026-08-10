import { PageHero } from "@/components/pages/PageHero";
import { Prose } from "@/components/pages/Prose";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { LegalPage } from "@/data/legal";

export function LegalTemplate({ page }: { page: LegalPage }) {
  return (
    <>
      <PageHero title={page.title} lead={page.summary} eyebrow="Legal" />
      <Section className="bg-bg">
        <Reveal>
          <p className="mb-8 text-[0.875rem] text-text-muted">
            Last updated: {page.updated}
          </p>
          <Prose>
            {page.sections.map((section) => (
              <div key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p.slice(0, 48)}>{p}</p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul>
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </Prose>
        </Reveal>
      </Section>
    </>
  );
}
