import Link from 'next/link';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Accordion } from '@/components/ui/Accordion';
import { Reveal } from '@/components/ui/Reveal';
import { faqs } from '@/data/faq';

export function Faq() {
  return (
    <Section id="faq">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            title="Questions we get asked"
            intro="If yours is not here, ask it directly. We would rather answer it now than after you have signed something."
          />
          <p className="mt-6 text-[0.9375rem] text-text-secondary">
            Still unsure?{' '}
            <Link href="/contact" className="font-medium text-accent underline-offset-4 hover:underline">
              Book a free consultation
            </Link>{' '}
            and we will tell you honestly whether we can help.
          </p>
        </div>

        <Reveal>
          <Accordion items={faqs} />
        </Reveal>
      </div>
    </Section>
  );
}
