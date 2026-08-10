import { Mail, MapPin, Phone } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { ContactForm } from './ContactForm';
import { siteConfig } from '@/config/site';

const reasons = [
  'A free consultation, not a sales call',
  'An honest answer on whether we can help',
  'A reply from a person within one business day',
];

export function FinalCta() {
  const { contact } = siteConfig;

  return (
    <Section id="contact" className="bg-bg">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading
            title="Tell us what you need"
            intro="Whether you are chasing your next role or your next hire, start with a conversation. It costs nothing and it is the fastest way to find out if we are the right fit."
          />

          <ul className="mt-8 space-y-3">
            {reasons.map((reason) => (
              <li key={reason} className="flex items-start gap-3 text-[0.9375rem] text-text-secondary">
                <span
                  aria-hidden="true"
                  className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                {reason}
              </li>
            ))}
          </ul>

          <dl className="mt-10 space-y-5 border-t border-border pt-8">
            <div className="flex gap-3.5">
              <dt className="sr-only">Email</dt>
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <dd>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-[0.9375rem] font-medium text-text-primary transition-colors hover:text-accent"
                >
                  {contact.email}
                </a>
              </dd>
            </div>
            <div className="flex gap-3.5">
              <dt className="sr-only">Phone</dt>
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <dd>
                <a
                  href={`tel:${contact.phone.replace(/\s/g, '')}`}
                  className="text-[0.9375rem] font-medium text-text-primary transition-colors hover:text-accent"
                >
                  {contact.phone}
                </a>
              </dd>
            </div>
            <div className="flex gap-3.5">
              <dt className="sr-only">Address</dt>
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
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
  );
}
