import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { images } from '@/data/images';

const paths = [
  {
    id: 'build',
    eyebrow: '01 / Build',
    title: 'Software, shipped by us.',
    body: 'You bring the problem. Our team designs, builds, and ships it, then keeps it running. Worldwide, including the US and Canada.',
    points: [
      'Software Development',
      'Web & Digital',
      'Quality Engineering',
      'Cloud & DevOps',
      'Corporate Upskilling',
    ],
    cta: { label: 'Explore services', href: '/services' },
    image: images.software,
  },
  {
    id: 'careers',
    eyebrow: '02 / Get hired',
    // This half speaks to the job seeker, not to an employer. We are not
    // contracted by companies to supply staff: candidates come to us directly
    // and we run their search for them. India only.
    title: 'Your next job, handled.',
    body: 'You want a better role. We rewrite your resume, apply on your behalf, line up the interviews and stay with you until you have an offer. Engineering, management or anything else you are qualified for. India.',
    points: [
      'Resume rewritten to clear ATS',
      'Applications sent on your behalf',
      'Interviews lined up and scheduled',
      'With you until you have the offer',
    ],
    cta: { label: 'Start your job search', href: '/contact?enquiry=candidate' },
    image: images.candidates,
  },
];

export function DualPath() {
  return (
    <Section id="for-you">
      <SectionHeading
        title="Two halves of one business."
        intro="Two things, and two different people. Companies come to us to get software built. Job seekers come to us to get hired."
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
