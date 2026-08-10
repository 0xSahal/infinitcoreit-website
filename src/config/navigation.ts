/**
 * The complete route tree for the site, defined up front so the mega menu is
 * finished from day one. Later phases only add page files at these paths.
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

/* ── Services: 6 groups, 16 pages ──────────────────────────────────── */
export const serviceGroups: NavGroup[] = [
  {
    label: 'Staffing & Recruitment',
    icon: 'users',
    links: [
      {
        label: 'USA IT Staffing',
        href: '/services/usa-it-staffing',
        description: 'Contract, C2H and direct-hire technical talent.',
      },
      {
        label: 'Canada IT Staffing',
        href: '/services/canada-it-staffing',
        description: 'Cross-border hiring with local compliance.',
      },
      {
        label: 'Talent Acquisition',
        href: '/services/talent-acquisition',
        description: 'End-to-end recruitment as a managed function.',
      },
    ],
  },
  {
    label: 'Software Development',
    icon: 'code',
    links: [
      {
        label: 'Website Development',
        href: '/services/website-development',
        description: 'Marketing sites and web platforms that convert.',
      },
      {
        label: 'Mobile App Development',
        href: '/services/mobile-app-development',
        description: 'Native and cross-platform iOS and Android.',
      },
      {
        label: 'Customized Platforms',
        href: '/services/customized-platforms',
        description: 'Internal tools and bespoke business systems.',
      },
    ],
  },
  {
    label: 'QA Services',
    icon: 'shield-check',
    links: [
      {
        label: 'Manual Testing',
        href: '/services/manual-testing',
        description: 'Exploratory and regression coverage by humans.',
      },
      {
        label: 'Automation Testing',
        href: '/services/automation-testing',
        description: 'Durable suites that run on every commit.',
      },
      {
        label: 'API Testing',
        href: '/services/api-testing',
        description: 'Contract, integration and security checks.',
      },
      {
        label: 'Mobile App Testing',
        href: '/services/mobile-app-testing',
        description: 'Real-device coverage across OS versions.',
      },
      {
        label: 'Load & Performance Testing',
        href: '/services/load-and-performance-testing',
        description: 'Find the ceiling before your users do.',
      },
    ],
  },
  {
    label: 'Cloud Services',
    icon: 'cloud',
    links: [
      {
        label: 'DevOps Services',
        href: '/services/devops',
        description: 'CI/CD, IaC and release engineering.',
      },
      {
        label: 'On-demand Cloud',
        href: '/services/on-demand-cloud',
        description: 'Provision, migrate and right-size your cloud.',
      },
    ],
  },
  {
    label: 'Supporting Partner',
    icon: 'file-text',
    links: [
      {
        label: 'Cover Letter Examples',
        href: '/services/cover-letter-examples',
        description: 'Templates that read like a person wrote them.',
      },
      {
        label: 'Sample Resumes',
        href: '/services/sample-resumes',
        description: 'ATS-ready formats by role and seniority.',
      },
    ],
  },
  {
    label: 'Referral Program',
    icon: 'gift',
    links: [
      {
        label: 'Referral Page',
        href: '/services/referral-program',
        description: 'Earn a bonus for every successful referral.',
      },
    ],
  },
];

/* ── Online Training: 6 categories, 26 courses ─────────────────────── */
export const trainingGroups: NavGroup[] = [
  {
    label: 'Cloud & DevOps',
    icon: 'cloud',
    links: [
      { label: 'DevOps', href: '/online-training/devops' },
      { label: 'Cyber Security', href: '/online-training/cyber-security' },
    ],
  },
  {
    label: 'QA & Testing',
    icon: 'shield-check',
    links: [
      { label: 'Manual Testing (QA)', href: '/online-training/manual-testing-qa' },
      { label: 'Automation Testing', href: '/online-training/automation-testing' },
    ],
  },
  {
    label: 'Mobile',
    icon: 'smartphone',
    links: [
      { label: 'Android App Development', href: '/online-training/android-app-development' },
      { label: 'Flutter App Development', href: '/online-training/flutter-app-development' },
      { label: 'iOS App Development', href: '/online-training/ios-app-development' },
    ],
  },
  {
    label: 'Data & AI',
    icon: 'bar-chart-3',
    links: [
      { label: 'Data Analyst', href: '/online-training/data-analyst' },
      { label: 'Database Administrator', href: '/online-training/database-administrator' },
      { label: 'Data Science', href: '/online-training/data-science' },
      { label: 'Machine Learning', href: '/online-training/machine-learning' },
      { label: 'Data Engineer', href: '/online-training/data-engineer' },
      { label: 'Tableau', href: '/online-training/tableau' },
      { label: 'Power BI', href: '/online-training/power-bi' },
    ],
  },
  {
    label: 'Full Stack & UI',
    icon: 'code',
    links: [
      { label: 'UI/UX Design', href: '/online-training/ui-ux' },
      { label: '.NET Core Full Stack', href: '/online-training/dotnet-core-full-stack' },
      { label: 'Java Full Stack', href: '/online-training/java-full-stack' },
      { label: 'Python Web', href: '/online-training/python-web' },
      { label: 'Angular', href: '/online-training/angular' },
      { label: 'React JS', href: '/online-training/react-js' },
      { label: 'MERN Stack', href: '/online-training/mern-stack' },
    ],
  },
  {
    label: 'Product & Agile',
    icon: 'compass',
    links: [
      { label: 'Business Analyst', href: '/online-training/business-analyst' },
      { label: 'Project Manager', href: '/online-training/project-manager' },
      { label: 'Scrum Master', href: '/online-training/scrum-master' },
      { label: 'Product Management', href: '/online-training/product-management' },
    ],
  },
];

/* ── Insights ──────────────────────────────────────────────────────── */
export const insightGroups: NavGroup[] = [
  {
    label: 'Insights',
    icon: 'newspaper',
    links: [
      { label: 'Blog', href: '/blog', description: 'Hiring and engineering practice.' },
      { label: 'Webinars', href: '/webinar', description: 'Live sessions and past recordings.' },
      { label: 'FAQ', href: '/faq', description: 'Straight answers on how we work.' },
      { label: 'Career', href: '/career', description: 'Open roles at InfinitCore IT.' },
      {
        label: 'Client Testimonials',
        href: '/testimonials',
        description: 'What candidates and clients say.',
      },
    ],
  },
];

/* ── Primary nav ───────────────────────────────────────────────────── */
export const mainNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About us', href: '/about' },
  { label: 'Online Training', href: '/online-training', groups: trainingGroups, columns: 3 },
  { label: 'Services', href: '/services', groups: serviceGroups, columns: 3 },
  { label: 'Insights', groups: insightGroups, columns: 1 },
  { label: 'Contact us', href: '/contact' },
];

export const primaryCta = { label: 'Book a Consultation', href: '/contact' };

/* ── Footer ────────────────────────────────────────────────────────── */
export const footerNav = {
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Career', href: '/career' },
    { label: 'Client Testimonials', href: '/testimonials' },
    { label: 'FAQ', href: '/faq' },
  ],
  services: [
    { label: 'USA IT Staffing', href: '/services/usa-it-staffing' },
    { label: 'Canada IT Staffing', href: '/services/canada-it-staffing' },
    { label: 'Talent Acquisition', href: '/services/talent-acquisition' },
    { label: 'Software Development', href: '/services/website-development' },
    { label: 'QA Services', href: '/services/automation-testing' },
    { label: 'Cloud & DevOps', href: '/services/devops' },
  ],
  policy: [
    { label: 'Terms of Use', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Cookie Policy', href: '/cookie-policy' },
    { label: 'Return Policy', href: '/return-policy' },
    { label: 'Disclaimer', href: '/disclaimer' },
    { label: 'Copyright Policy', href: '/copyright-policy' },
  ],
} as const;

/** Sanity check used by the nav tests / verification pass. */
export const navCounts = {
  services: serviceGroups.reduce((n, g) => n + g.links.length, 0),
  training: trainingGroups.reduce((n, g) => n + g.links.length, 0),
  insights: insightGroups.reduce((n, g) => n + g.links.length, 0),
};
