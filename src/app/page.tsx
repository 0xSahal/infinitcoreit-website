import { Hero } from '@/components/sections/Hero';
import { TwoPillars } from '@/components/sections/TwoPillars';
import { ProofStrip } from '@/components/sections/ProofStrip';
import { BuildDetail } from '@/components/sections/BuildDetail';
import { StaffDetail } from '@/components/sections/StaffDetail';
import { WhyInfinitCore } from '@/components/sections/WhyInfinitCore';
import { Process } from '@/components/sections/Process';
import { WorkTeaser } from '@/components/sections/WorkTeaser';
import { ClosingCta } from '@/components/sections/ClosingCta';

/**
 * Homepage section order is fixed by build prompt v2 §5. It carries the whole
 * business: a client who reads nothing else should come away understanding both
 * pillars, both geographies, and how to start.
 *
 * 01 Hero          02 Two Pillars    03 Proof strip
 * 04 Build detail  05 Staff detail   06 Why Infinit Core
 * 07 Process       08 Work teaser    09 Closing CTA     10 Footer (in layout)
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TwoPillars />
      <ProofStrip />
      <BuildDetail />
      <StaffDetail />
      <WhyInfinitCore />
      <Process />
      <WorkTeaser />
      <ClosingCta />
    </>
  );
}
