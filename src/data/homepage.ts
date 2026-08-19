/**
 * Homepage content, per build prompt v2 §5.
 *
 * Copy follows v2 §7: no em dashes, no adverbs, no banned vocabulary, active
 * voice with a human subject, sentence case in UI, numbers over adjectives.
 * Where v2 supplies exact wording it is used verbatim.
 */
import { buildServices, talentServices } from '@/config/navigation';

/* ── 01 Hero ───────────────────────────────────────────────────────── */
export const hero = {
  eyebrow: 'Consulting Beyond Limits',
  /** Rendered as two masked lines. v2 §01, the recommended primary. */
  headline: ['We build the software.', 'Or we build your team.'],
  subhead:
    'Product engineering for companies worldwide. Vetted engineers placed with teams across India.',
  primaryCta: { label: 'Start a project', href: '/contact' },
  secondaryCta: { label: 'Hire engineers', href: '/contact?enquiry=hiring' },
} as const;

/* ── 02 Two Pillars ────────────────────────────────────────────────── */
export type Pillar = {
  number: string;
  key: 'build' | 'staff';
  label: string;
  title: string;
  body: string;
  items: { label: string; href: string }[];
  geography: string;
  cta: { label: string; href: string };
};

export const pillars: Pillar[] = [
  {
    number: '01',
    key: 'build',
    label: 'Build',
    title: 'Software, shipped by us.',
    body: 'You bring the problem. Our team designs, builds, and ships it, then keeps it running.',
    items: buildServices.map(({ label, href }) => ({ label, href })),
    geography: 'US · Canada · UK · Gulf',
    cta: { label: 'Explore services', href: '/services' },
  },
  {
    number: '02',
    key: 'staff',
    label: 'Staff',
    title: 'Engineers, ready to start.',
    body: 'You need people. We source, screen, and place engineers who contribute from week one.',
    items: talentServices.map(({ label, href }) => ({ label, href })),
    geography: 'India, expanding globally',
    cta: { label: 'Talk about hiring', href: '/talent' },
  },
];

/* ── 04 Build detail ───────────────────────────────────────────────── */
export type BuildCard = {
  title: string;
  href: string;
  body: string;
  tags: string[];
};

export const buildCards: BuildCard[] = [
  {
    title: 'Software Development',
    href: '/services/software-development',
    body: 'Custom platforms, web applications, APIs and mobile apps, built by the team that will maintain them.',
    tags: ['Platforms', 'APIs', 'Mobile'],
  },
  {
    title: 'Web & Digital',
    href: '/services/web-digital',
    body: 'Marketing sites, e-commerce and CMS builds that your marketing team can run without filing a ticket.',
    tags: ['Marketing sites', 'E-commerce', 'CMS'],
  },
  {
    title: 'Quality Engineering',
    href: '/services/quality-engineering',
    body: 'Manual QA, test automation, performance and security testing, run against the release you are about to ship.',
    tags: ['Automation', 'Performance', 'Security'],
  },
  {
    title: 'Cloud & DevOps',
    href: '/services/cloud-devops',
    body: 'Migration to AWS and Azure, CI/CD pipelines, infrastructure as code and monitoring you can act on.',
    tags: ['AWS & Azure', 'CI/CD', 'Monitoring'],
  },
  {
    title: 'Corporate Upskilling',
    href: '/services/corporate-upskilling',
    body: 'Training programs delivered to your existing team, scoped against the stack you already run.',
    tags: ['Team training', 'Stack specific', 'On site or remote'],
  },
];

/* ── 05 Staff detail ───────────────────────────────────────────────── */
export const staffSteps = [
  {
    number: '01',
    title: 'Tell us the role',
    body: 'Skills, seniority, budget, start date.',
  },
  {
    number: '02',
    title: 'We shortlist',
    body: 'Screened candidates within five working days. Technical screening included.',
  },
  {
    number: '03',
    title: 'You interview and start',
    body: 'You choose. We handle contracts, onboarding, and payroll.',
  },
] as const;

export const rolesCovered = [
  'Software',
  'QA',
  'DevOps',
  'Data',
  'Cloud',
  'Product',
  'Design',
] as const;

/* ── 06 Why Infinit Core ───────────────────────────────────────────── */
/**
 * v2 §06: "Do not ship any of these four until the client confirms each is
 * true. An undeliverable promise on the homepage becomes a dispute in month
 * three."
 *
 * Flip `confirmed` to true per point once the client has confirmed it. The
 * section renders an unmistakable review banner while any point is still
 * false, and each unconfirmed point is badged.
 */
export type Differentiator = {
  title: string;
  body: string;
  confirmed: boolean;
};

export const differentiators: Differentiator[] = [
  {
    title: 'Both halves under one roof',
    body: 'A client who builds with us can staff with us. One contract owner, one point of contact, no handover between vendors.',
    confirmed: false,
  },
  {
    title: 'Engineers screened by engineers',
    body: 'Technical screening is run by people who write code, not by recruiters matching keywords against a job description.',
    confirmed: false,
  },
  {
    title: 'Shortlist turnaround in the contract',
    body: 'Five working days to a screened shortlist, written into the agreement rather than promised in a call.',
    confirmed: false,
  },
  {
    title: 'Direct access to the people doing the work',
    body: 'You talk to the engineers on your project. No account manager relaying questions to a team you never meet.',
    confirmed: false,
  },
];

/* ── 07 Process ────────────────────────────────────────────────────── */
/** Scoped to Build. Staff has its own three steps above (v2 §07). */
export const processSteps = [
  {
    number: '01',
    title: 'Scope',
    body: 'We work through the problem, the constraints and the budget until both sides can describe the same outcome.',
  },
  {
    number: '02',
    title: 'Design',
    body: 'Architecture, interface and delivery plan. You see the shape of the thing before we write production code.',
  },
  {
    number: '03',
    title: 'Build',
    body: 'Two week cycles with working software at the end of each one. You review progress against the plan, not a status deck.',
  },
  {
    number: '04',
    title: 'Run',
    body: 'We ship it, monitor it and keep it running. Support terms are agreed before launch, not after the first incident.',
  },
] as const;

/* ── 09 Closing CTA ────────────────────────────────────────────────── */
export const closingCta = {
  title: 'Two ways in.',
  body: "Tell us what you're building, or tell us who you need.",
  primaryCta: { label: 'Start a project', href: '/contact' },
  secondaryCta: { label: 'Hire engineers', href: '/contact?enquiry=hiring' },
} as const;
