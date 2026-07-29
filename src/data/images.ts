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
 * Hero photography note. Rejected during selection, recorded so nobody
 * re-adds them: photo-1600880292203-757bb62b4baf (colleagues high-fiving) and
 * photo-1573497019940-1c28c88b4f3e (studio headshot) are the exact
 * corporate-staffing stock look PRODUCT.md lists as an anti-reference.
 */
export const images = {
  hero: {
    src: src('photo-1541746972996-4e0b0f43e02a', 2000),
    alt: 'A lit meeting room seen through glass from a dark corridor, a team still working into the evening',
  },
  heroAlt: {
    src: src('photo-1522071820081-009f0129c71c', 1800),
    alt: 'A team of engineers working together on laptops around a shared table',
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
