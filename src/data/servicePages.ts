import type { ImageKey } from './images';

export type ServiceHighlight = {
  title: string;
  description: string;
  icon: string;
};

export type ServicePage = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  audience: string;
  outcomes: string[];
  highlights: ServiceHighlight[];
  steps: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  image: ImageKey;
  ctaLabel?: string;
  ctaHref?: string;
  ctaBandTitle?: string;
  ctaBandIntro?: string;
  /** Where the "back to the pillar" link points. Defaults to /services. */
  indexLabel?: string;
  indexHref?: string;
};

/**
 * Pillar A, Build. Five services, per build prompt v2 §3.
 *
 * Copy follows v2 §7. Phase 2 adds the SEO body copy, the full FAQ sets and
 * the schema; these carry the real definitions in the meantime.
 */
export const servicePages: ServicePage[] = [
  {
    slug: 'software-development',
    title: 'Software Development',
    eyebrow: 'Build',
    summary:
      'Custom platforms, web applications, APIs and mobile apps, built by the team that will maintain them.',
    audience: 'Companies with a product to build and no team free to build it.',
    outcomes: [
      'A working system in production, not a prototype',
      'Code your own engineers can read and extend',
      'A support arrangement agreed before launch',
    ],
    highlights: [
      {
        title: 'Platforms and internal tools',
        description:
          'The systems your business runs on: workflow tools, portals, admin surfaces, reporting.',
        icon: 'layers',
      },
      {
        title: 'APIs and integrations',
        description:
          'Services that connect what you already own, with the contracts and tests to keep them stable.',
        icon: 'code',
      },
      {
        title: 'Mobile applications',
        description: 'iOS and Android, native or cross-platform, chosen against your roadmap.',
        icon: 'smartphone',
      },
    ],
    steps: [
      { title: 'Scope', description: 'We agree the problem, the constraints and the budget.' },
      { title: 'Design', description: 'Architecture and interface, reviewed before code starts.' },
      { title: 'Build', description: 'Two week cycles, working software at the end of each.' },
      { title: 'Run', description: 'We ship it, monitor it and support it on agreed terms.' },
    ],
    faqs: [
      {
        question: 'Do you work fixed price or time and materials?',
        answer:
          'Both. Fixed price suits work with a firm scope. Time and materials suits work where the scope will move, and we set a cap so the budget stays predictable.',
      },
      {
        question: 'Who owns the code?',
        answer:
          'You do, from the first commit. The repository is yours and we work inside it.',
      },
      {
        question: 'What happens after launch?',
        answer:
          'We agree support terms before you go live, so the response time and the cost are settled while nothing is on fire.',
      },
    ],
    image: 'software',
  },
  {
    slug: 'web-digital',
    title: 'Web & Digital',
    eyebrow: 'Build',
    summary:
      'Marketing sites, e-commerce and CMS builds that your marketing team can run without filing a ticket.',
    audience: 'Companies whose website is costing them leads or costing them time.',
    outcomes: [
      'A site your marketing team can edit',
      'Page load times that hold up on a phone',
      'Analytics and tracking wired before launch',
    ],
    highlights: [
      {
        title: 'Marketing sites',
        description: 'Fast, accessible, and built so a non-developer can publish a page.',
        icon: 'layers',
      },
      {
        title: 'E-commerce',
        description: 'Storefronts, checkout and payment, integrated with the stock system you use.',
        icon: 'briefcase',
      },
      {
        title: 'CMS builds',
        description: 'Structured content models, so the site grows without a rebuild.',
        icon: 'file-text',
      },
    ],
    steps: [
      { title: 'Audit', description: 'What the current site does, and where it loses people.' },
      { title: 'Structure', description: 'Content model and page architecture before visual design.' },
      { title: 'Build', description: 'Front end, CMS and integrations, reviewed on staging.' },
      { title: 'Launch', description: 'Migration, redirects and tracking, then handover training.' },
    ],
    faqs: [
      {
        question: 'Which CMS do you use?',
        answer:
          'We pick against how your team works. Sanity and Payload suit teams who publish often. WordPress still suits teams already trained on it.',
      },
      {
        question: 'Can you work with our existing brand?',
        answer:
          'Yes. If you have brand guidelines we build to them. If you do not, we agree a small set of rules first so the site stays consistent.',
      },
    ],
    image: 'workspace',
  },
  {
    slug: 'quality-engineering',
    title: 'Quality Engineering',
    eyebrow: 'Build',
    summary:
      'Manual QA, test automation, performance and security testing, run against the release you are about to ship.',
    audience: 'Teams shipping often enough that manual regression testing has stopped scaling.',
    outcomes: [
      'A regression suite that runs on every commit',
      'Load limits measured before your users find them',
      'Defects found in staging rather than production',
    ],
    highlights: [
      {
        title: 'Test automation',
        description: 'Suites that survive refactors, rather than breaking on every selector change.',
        icon: 'shield-check',
      },
      {
        title: 'Performance and load',
        description: 'Where the system stops coping, measured, with the bottleneck named.',
        icon: 'bar-chart-3',
      },
      {
        title: 'Security testing',
        description: 'Common attack paths checked against your endpoints and your auth flow.',
        icon: 'key-round',
      },
    ],
    steps: [
      { title: 'Assess', description: 'Current coverage, current gaps, current cost of a bad release.' },
      { title: 'Plan', description: 'What gets automated, what stays manual, and why.' },
      { title: 'Implement', description: 'Suites written and wired into your pipeline.' },
      { title: 'Maintain', description: 'Coverage tracked as the product changes.' },
    ],
    faqs: [
      {
        question: 'Can you work inside our existing pipeline?',
        answer:
          'Yes. We write into the CI you already run rather than asking you to move to ours.',
      },
      {
        question: 'Do you replace our QA team?',
        answer:
          'No. We usually work alongside an existing team, taking the automation load so they can focus on exploratory testing.',
      },
    ],
    image: 'qa',
  },
  {
    slug: 'cloud-devops',
    title: 'Cloud & DevOps',
    eyebrow: 'Build',
    summary:
      'Migration to AWS and Azure, CI/CD pipelines, infrastructure as code and monitoring you can act on.',
    audience: 'Teams whose deploys are slow, manual, or frightening.',
    outcomes: [
      'Deploys that take minutes and need no ceremony',
      'Infrastructure defined in code and reviewable',
      'Alerts that tell you what broke and where',
    ],
    highlights: [
      {
        title: 'Cloud migration',
        description: 'Moving what you run today onto AWS or Azure without a weekend outage.',
        icon: 'cloud',
      },
      {
        title: 'CI/CD',
        description: 'Build, test and release pipelines, with a rollback that has been tested.',
        icon: 'send',
      },
      {
        title: 'Monitoring',
        description: 'Dashboards and alerts tuned so an alert means somebody has to act.',
        icon: 'target',
      },
    ],
    steps: [
      { title: 'Review', description: 'Current infrastructure, cost and release process.' },
      { title: 'Plan', description: 'Target architecture, migration order and rollback points.' },
      { title: 'Move', description: 'Environment by environment, with production last.' },
      { title: 'Operate', description: 'Monitoring, runbooks and handover to your team.' },
    ],
    faqs: [
      {
        question: 'AWS or Azure?',
        answer:
          'Whichever your team can operate. If you have no preference we recommend one against your stack and your existing licensing.',
      },
      {
        question: 'Can you reduce our cloud bill?',
        answer:
          'Often. Idle environments, oversized instances and forgotten storage are the usual causes. We report what we find before changing anything.',
      },
    ],
    image: 'cloud',
  },
  {
    slug: 'corporate-upskilling',
    title: 'Corporate Upskilling',
    eyebrow: 'Build',
    summary:
      'Training programs delivered to your existing team, scoped against the stack you already run.',
    audience: 'Companies whose team needs a skill the business already depends on.',
    outcomes: [
      'Engineers working in the stack you chose',
      'Training built around your codebase, not a generic syllabus',
      'A measure of what changed after the program',
    ],
    highlights: [
      {
        title: 'Scoped to your stack',
        description: 'We teach against the tools and the code your team works in every day.',
        icon: 'graduation-cap',
      },
      {
        title: 'Delivered live',
        description: 'Instructor led, on site or remote, with sessions recorded for the team.',
        icon: 'users',
      },
      {
        title: 'Measured',
        description: 'A baseline before and an assessment after, so the spend has a result.',
        icon: 'clipboard-check',
      },
    ],
    steps: [
      { title: 'Assess', description: 'Where the team is now, against where the work needs them.' },
      { title: 'Design', description: 'A syllabus written against your codebase and your roadmap.' },
      { title: 'Deliver', description: 'Live sessions with exercises drawn from your own systems.' },
      { title: 'Review', description: 'Assessment, and a plan for what the team learns next.' },
    ],
    faqs: [
      {
        question: 'Is this the same as your individual courses?',
        answer:
          'No. This is delivered to a company for its own team. Individual course sales are a separate program and are not sold here.',
      },
      {
        question: 'How large can a cohort be?',
        answer:
          'Small enough that everyone gets time with the instructor. We agree the cap when we scope the program.',
      },
    ],
    image: 'training',
  },
];

export const serviceSlugs = servicePages.map((page) => page.slug);

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((page) => page.slug === slug);
}
