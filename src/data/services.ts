export type ServicePillar = {
  id: string;
  title: string;
  outcome: string;
  description: string;
  icon: string;
  href: string;
  points: string[];
  /** Bento emphasis, 'wide' spans two columns on lg. */
  span?: 'wide' | 'normal';
};

export const servicePillars: ServicePillar[] = [
  {
    id: 'staffing',
    title: 'IT Staffing & Recruitment',
    outcome: 'Roles filled',
    description:
      'Contract, contract-to-hire, direct placement and dedicated teams. We source, screen and present only the candidates worth your interview slots.',
    icon: 'users',
    href: '/services/usa-it-staffing',
    points: ['USA IT Staffing', 'Canada IT Staffing', 'Talent Acquisition'],
    span: 'wide',
  },
  {
    id: 'software',
    title: 'Software Development',
    outcome: 'Products shipped',
    description:
      'Websites, mobile apps and custom internal platforms, delivered by engineers who have shipped them before.',
    icon: 'code',
    href: '/services/website-development',
    points: ['Website Development', 'Mobile Apps', 'Custom Platforms'],
  },
  {
    id: 'qa',
    title: 'QA & Testing',
    outcome: 'Defects caught early',
    description:
      'Manual and automated coverage that catches regressions before your users file the ticket.',
    icon: 'shield-check',
    href: '/services/automation-testing',
    points: ['Manual & Automation', 'API & Mobile', 'Load & Performance'],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    outcome: 'Releases made routine',
    description:
      'CI/CD pipelines, infrastructure as code and cloud migration that turn deploys into a non-event.',
    icon: 'cloud',
    href: '/services/devops',
    points: ['DevOps Services', 'On-demand Cloud'],
  },
  {
    id: 'training',
    title: 'Online Training',
    outcome: 'Teams levelled up',
    description:
      'Instructor-led programs mapped to roles the market is actually posting, delivered to your team or to individuals.',
    icon: 'graduation-cap',
    href: '/online-training/devops',
    points: ['25 live programs', 'Role-mapped curriculum', 'Corporate cohorts'],
    span: 'wide',
  },
  {
    id: 'partner',
    title: 'Supporting Partner Services',
    outcome: 'Shortlists that read well',
    description:
      'Resume and profile standards we apply before a candidate reaches your inbox, so you read signal rather than formatting.',
    icon: 'file-text',
    href: '/services/sample-resumes',
    points: ['Sample Resumes', 'Cover Letters', 'Profile Marketing'],
  },
];
