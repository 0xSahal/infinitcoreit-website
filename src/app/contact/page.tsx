import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/pages/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { siteConfig } from "@/config/site";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Talk to Infinit Core IT about a project to build or a role to fill. We reply within one business day.",
};

export default function ContactPage() {
  const { contact } = siteConfig;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you need"
        lead="A free consultation, not a sales call. Expect a reply from a person within one business day."
        image={images.contact}
      />

      <Section className="bg-bg">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              title="Get in touch"
              intro="Tell us what you are building, or tell us who you need. We reply within one business day."
            />
            <dl className="mt-10 space-y-5 border-t border-border pt-8">
              <div className="flex gap-3.5">
                <dt className="sr-only">Email</dt>
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <dd>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-[0.9375rem] font-medium text-text-primary transition-colors hover:text-accent"
                  >
                    {contact.email}
                  </a>
                  <p className="mt-0.5 text-[0.8125rem] text-text-muted">
                    {contact.emailLabel}
                  </p>
                </dd>
              </div>
              <div className="flex gap-3.5">
                <dt className="sr-only">Phone</dt>
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <dd>
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, "")}`}
                    className="text-[0.9375rem] font-medium text-text-primary transition-colors hover:text-accent"
                  >
                    {contact.phone}
                  </a>
                  <p className="mt-0.5 text-[0.8125rem] text-text-muted">
                    {contact.phoneLabel}
                  </p>
                </dd>
              </div>
              <div className="flex gap-3.5">
                <dt className="sr-only">Address</dt>
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <dd className="text-[0.9375rem] text-text-secondary">
                  {contact.address.line1}
                  {contact.address.line2 ? (
                    <>
                      <br />
                      {contact.address.line2}
                    </>
                  ) : null}
                </dd>
              </div>
            </dl>
          </div>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
