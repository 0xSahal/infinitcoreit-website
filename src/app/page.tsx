import { Hero } from '@/components/sections/Hero';
import { TrustStrip } from '@/components/sections/TrustStrip';
import { DualPath } from '@/components/sections/DualPath';
import { Stats } from '@/components/sections/Stats';
import { Services } from '@/components/sections/Services';
import { Process } from '@/components/sections/Process';
import { Differentiators } from '@/components/sections/Differentiators';
import { TrainingPreview } from '@/components/sections/TrainingPreview';
import { Testimonials } from '@/components/sections/Testimonials';
import { Referral } from '@/components/sections/Referral';
import { Insights } from '@/components/sections/Insights';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';

/**
 * Section order encodes the conversion funnel: establish that there are two
 * audiences, qualify the visitor into one, then build credibility before
 * asking for anything. Reordering should be a deliberate decision.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <DualPath />
      <Stats />
      <Services />
      <Process />
      <Differentiators />
      <TrainingPreview />
      <Testimonials />
      <Referral />
      <Insights />
      <Faq />
      <FinalCta />
    </>
  );
}
