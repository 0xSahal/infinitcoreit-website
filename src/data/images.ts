/**
 * Curated Unsplash photography. Every ID below was verified to return 200 from
 * images.unsplash.com before being committed.
 *
 * These are hotlinked through next/image (see `images.remotePatterns` in
 * next.config.ts). They can be pulled into /public/images later for CDN
 * independence and a tighter CSP without touching any component.
 */
const UNSPLASH = "https://images.unsplash.com";

const src = (id: string, w = 1600, q = 78) =>
  `${UNSPLASH}/${id}?w=${w}&q=${q}&auto=format&fit=crop`;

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
    // Client-supplied, generated to brief. Local rather than Unsplash: the
    // composition is built around this hero's wash (subject right of centre,
    // quiet left third) so it must not be swapped casually.
    src: "/images/hero.jpg",
    alt: "Two engineers at a desk reviewing code on a monitor in an open-plan office, colleagues working behind them",
  },
  candidates: {
    src: src("photo-1543269865-cbf427effbad", 1200),
    alt: "Four colleagues talking and laughing over coffee and a tablet",
  },
  employers: {
    src: src("photo-1552664730-d307ca884978", 1200),
    alt: "A person presenting at a wall of sticky notes to a seated team",
  },
  training: {
    src: src("photo-1531482615713-2afd69097998", 1200),
    alt: "Two developers reviewing code together on a laptop screen",
  },
  workspace: {
    src: src("photo-1521737604893-d14cc237f11d", 1400),
    alt: "A collaborative workspace with people working at a long table",
  },
  office: {
    src: src("photo-1497366754035-f200968a6e72", 1400),
    alt: "A quiet modern office corridor lined with glass meeting rooms",
  },
  about: {
    src: src("photo-1522071820081-009f0129c71c", 1600),
    alt: "A diverse engineering team collaborating around laptops",
  },
  contact: {
    src: src("photo-1497366216548-37526070297c", 1600),
    alt: "Bright modern office interior with desks and natural light",
  },
  career: {
    src: src("photo-1600880292089-90a7e086ee0c", 1600),
    alt: "Two professionals reviewing notes together at a desk",
  },
  webinar: {
    src: src("photo-1596524430615-b46475ddff6e", 1600),
    alt: "Person speaking on a video call with headphones and a laptop",
  },
  blog: {
    src: src("photo-1454165804606-c3d57bc86b40", 1600),
    alt: "Hands typing on a laptop next to a notebook and coffee",
  },
  staffing: {
    src: src("photo-1600880292203-757bb62b4baf", 1600),
    alt: "Team members collaborating in a bright office",
  },
  software: {
    src: src("photo-1461749280684-dccba630e2f6", 1600),
    alt: "Close-up of code on a monitor during development",
  },
  qa: {
    src: src("photo-1516321318423-f06f85e504b3", 1600),
    alt: "Laptop open on a desk with diagrams and notes nearby",
  },
  cloud: {
    src: src("photo-1451187580459-43490279c0fa", 1600),
    alt: "Abstract digital network over a dark globe",
  },
  mobile: {
    src: src("photo-1512941937669-90a1b58e7e9c", 1600),
    alt: "Hands holding a smartphone with an app interface visible",
  },
  data: {
    src: src("photo-1551288049-bebda4e38f71", 1600),
    alt: "Analytics dashboards and charts on a widescreen display",
  },
  referral: {
    src: src("photo-1529156069898-49953e39b3ac", 1600),
    alt: "Friends talking together outdoors in natural light",
  },
} as const;

export type ImageKey = keyof typeof images;
