/**
 * The route tree, per build prompt v2 §4.
 *
 * Exactly two dropdowns, mirroring the two pillars of the business. Nothing
 * else earns a top-level slot. Every candidate-facing route from v1 is gone
 * (decision D-016): the site sells to companies, and candidates reach us
 * through one footer link at /talent-network.
 */

export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavGroup = {
  label: string;
  /** lucide icon name, resolved through components/ui/DynIcon */
  icon: string;
  links: NavLink[];
};

export type NavItem =
  | { label: string; href: string; groups?: never; columns?: never }
  | { label: string; href?: string; groups: NavGroup[]; columns: 1 | 2 | 3 | 4 };

/* ── Pillar A: Build ───────────────────────────────────────────────── */
export const buildServices: NavLink[] = [
  {
    label: 'Software Development',
    href: '/services/software-development',
    description: 'Custom platforms, web apps, APIs, mobile',
  },
  {
    label: 'Web & Digital',
    href: '/services/web-digital',
    description: 'Marketing sites, e-commerce, CMS builds',
  },
  {
    label: 'Quality Engineering',
    href: '/services/quality-engineering',
    description: 'Manual QA, test automation, performance, security testing',
  },
  {
    label: 'Cloud & DevOps',
    href: '/services/cloud-devops',
    description: 'Migration, AWS and Azure, CI/CD, infrastructure, monitoring',
  },
  {
    label: 'Corporate Upskilling',
    href: '/services/corporate-upskilling',
    description: "Training programs delivered to a client's existing team",
  },
];

/* ── Pillar B: Staff ───────────────────────────────────────────────── */
export const talentServices: NavLink[] = [
  {
    label: 'Contract Staffing',
    href: '/talent/contract-staffing',
    description: 'Engineers on contract, billed monthly',
  },
  {
    label: 'Contract-to-Hire',
    href: '/talent/contract-to-hire',
    description: 'Trial period, then you convert to payroll',
  },
  {
    label: 'Permanent Placement',
    href: '/talent/permanent-placement',
    description: 'Direct hire, one-time fee',
  },
  {
    label: 'Dedicated Teams',
    href: '/talent/dedicated-teams',
    description: "A managed squad working as an extension of your team",
  },
];

export const serviceGroups: NavGroup[] = [
  { label: 'Build', icon: 'code', links: buildServices },
];

export const talentGroups: NavGroup[] = [
  { label: 'Staff', icon: 'users', links: talentServices },
];

/* ── Primary nav ───────────────────────────────────────────────────── */
export const mainNav: NavItem[] = [
  { label: 'Services', groups: serviceGroups, columns: 1 },
  { label: 'Talent', groups: talentGroups, columns: 1 },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const primaryCta = { label: 'Start a project', href: '/contact' };

/**
 * v2 §4.1: on /talent/* the nav CTA swaps to "Hire engineers" and points at
 * the same form with the enquiry type pre-selected.
 */
export const talentCta = { label: 'Hire engineers', href: '/contact?enquiry=hiring' };

export function ctaForPath(pathname: string) {
  return pathname.startsWith('/talent') ? talentCta : primaryCta;
}

/* ── Footer: four columns, per v2 §10 ──────────────────────────────── */
export const footerNav = {
  services: buildServices.map(({ label, href }) => ({ label, href })),
  talent: talentServices.map(({ label, href }) => ({ label, href })),
  company: [
    { label: 'About', href: '/about' },
    { label: 'Work', href: '/work' },
    { label: 'Contact', href: '/contact' },
    // Candidate capture lives here and nowhere else (v2 §4.3, decision D-020).
    // Never link this from the homepage, the nav, or any Talent page.
    { label: 'Join our talent network', href: '/talent-network' },
  ],
  legal: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
  ],
} as const;

/** Sanity check used by the verification pass. */
export const navCounts = {
  services: buildServices.length,
  talent: talentServices.length,
};
