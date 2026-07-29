/**
 * Curated Unsplash photography. Every ID below was verified to return 200 from
 * images.unsplash.com before being committed.
 *
 * These are hotlinked through next/image (see `images.remotePatterns` in
 * next.config.ts). They can be pulled into /public/images later for CDN
 * independence and a tighter CSP without touching any component.
 */
const UNSPLASH = 'https://images.unsplash.com';

const src = (id: string, w = 1600, q = 78) => `${UNSPLASH}/${id}?w=${w}&q=${q}&auto=format&fit=crop`;

/*
 * Hero photography notes, recorded so rejected options do not creep back.
 *
 * Rejected as the corporate-staffing stock look PRODUCT.md lists as an
 * anti-reference: photo-1600880292203-757bb62b4baf (colleagues high-fiving),
 * photo-1573497019940-1c28c88b4f3e (studio headshot).
 *
 * Rejected as too ambiguous: photo-1541746972996-4e0b0f43e02a (a lit meeting
 * room seen from a dark corridor). Atmospheric and it graded beautifully into
 * the navy, but it did not say what the business does, which is the hero's
 * first job.
 *
 * The chosen frame shows engineers mid-work with code visible on the screens.
 * That is the fastest legible signal for "software teams", and the people in
 * it carry the staffing half.
 */
export const images = {
  hero: {
    src: src('photo-1522071820081-009f0129c71c', 2000),
    alt: 'Software engineers working together around a shared table, code open on their laptop screens',
  },
  candidates: {
    src: src('photo-1543269865-cbf427effbad', 1200),
    alt: 'Four colleagues talking and laughing over coffee and a tablet',
  },
  employers: {
    src: src('photo-1552664730-d307ca884978', 1200),
    alt: 'A person presenting at a wall of sticky notes to a seated team',
  },
  training: {
    src: src('photo-1531482615713-2afd69097998', 1200),
    alt: 'Two developers reviewing code together on a laptop screen',
  },
  workspace: {
    src: src('photo-1521737604893-d14cc237f11d', 1400),
    alt: 'A collaborative workspace with people working at a long table',
  },
  office: {
    src: src('photo-1497366754035-f200968a6e72', 1400),
    alt: 'A quiet modern office corridor lined with glass meeting rooms',
  },
} as const;

export type ImageKey = keyof typeof images;
