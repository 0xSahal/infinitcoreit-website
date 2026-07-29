import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { images } from '@/data/images';

const paths = [
  {
    id: 'candidates',
    eyebrow: 'For job seekers',
    title: 'You need the interview, not another rejection email',
    body: 'Built for candidates on OPT, STEM OPT and H1B who are competing against the clock and a stack of local applicants.',
    points: [
      'ATS-optimized resume rebuilt from scratch',
      'Your profile marketed to companies actively hiring',
      'Direct routes to hiring managers, not application queues',
      'Support that continues until you are placed',
    ],
    cta: { label: 'See the placement program', href: '/services/talent-acquisition' },
    image: images.candidates,
  },
  {
    id: 'employers',
    eyebrow: 'For employers',
    title: 'You need the role filled and the thing shipped',
    body: 'Staffing across the US and Canada, plus engagement teams for software, QA and cloud when hiring is not the fastest route.',
    points: [
      'Contract, contract-to-hire and direct placement',
      'Pre-screened candidates, not resume volume',
      'Software, QA and DevOps teams on demand',
      'One partner across talent and delivery',
    ],
    cta: { label: 'Talk about your roles', href: '/contact' },
    image: images.employers,
  },
];

export function DualPath() {
  return (
    <Section id="for-you">
      <SectionHeading
        title="Two problems. One partner."
        intro="Most firms pick a side. We work both, which means the person we place and the company we place them at are each getting our full attention."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
        {paths.map((path, index) => (
          <Reveal key={path.id} delay={index * 0.1}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface transition-colors duration-300 hover:border-accent/50">
              <div className="relative aspect-[16/8] overflow-hidden">
                <Image
                  src={path.image.src}
                  alt={path.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 to-navy-deep/10"
                />
                <span className="absolute top-4 left-4 rounded-pill bg-white/12 px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.12em] text-white uppercase backdrop-blur-sm">
                  {path.eyebrow}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h3 className="font-display text-[1.375rem] leading-snug font-bold">
                  {path.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-text-secondary">
                  {path.body}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {path.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[0.875rem] text-text-secondary">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>

                <Link
                  href={path.cta.href}
                  className="group/cta mt-8 inline-flex items-center gap-2 self-start text-[0.9375rem] font-semibold text-accent"
                >
                  {path.cta.label}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
