import type { ImageKey } from "./images";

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
};

const staffingFaqs = [
  {
    question: "Which roles do you staff?",
    answer:
      "Engineering, QA, data, cloud/DevOps and related technical roles across contract, contract-to-hire and direct hire. We match against the brief you give us rather than flooding your calendar with half-fit profiles.",
  },
  {
    question: "Do you guarantee a placement?",
    answer:
      "No honest firm can. We commit to quality shortlists and clear communication through offer and onboarding rather than resume volume.",
  },
  {
    question: "How quickly can you present candidates to an employer?",
    answer:
      "For active roles with a clear brief, we typically share a shortlist within days, not weeks. Timeline depends on seniority, stack and location constraints.",
  },
];

const deliveryFaqs = [
  {
    question: "How do you scope an engagement?",
    answer:
      "We start with outcomes, constraints and timeline. You get a written scope before work begins, no surprise change orders for work that was always in the brief.",
  },
  {
    question: "Do you work with existing teams or as a standalone unit?",
    answer:
      "Both. We can embed with your engineers or deliver as a managed pod with a single point of contact.",
  },
  {
    question: "What does handoff look like?",
    answer:
      "Documentation, credentials, and a walkthrough with your team. We do not disappear the week after go-live.",
  },
];

export const servicePages: ServicePage[] = [
  {
    slug: "usa-it-staffing",
    title: "USA IT staffing that gets people in front of hiring managers",
    eyebrow: "Staffing & Recruitment",
    summary:
      "Contract, contract-to-hire and direct-hire technical talent across the United States. We source, screen and present candidates worth your interview slots.",
    audience:
      "US employers filling engineering, QA, data and cloud roles who need shortlists that respect their calendar.",
    outcomes: [
      "Shortlists built against the actual job, not a keyword dump",
      "Direct outreach to hiring managers when the role allows",
      "Screening against skills, seniority, location and work authorization",
      "Support through offer negotiation and onboarding",
    ],
    highlights: [
      {
        title: "Technical screening",
        description: "We validate skills before you spend a calendar slot.",
        icon: "clipboard-check",
      },
      {
        title: "Market coverage",
        description:
          "Roles across major US tech hubs and remote-friendly teams.",
        icon: "users",
      },
      {
        title: "Clear briefs",
        description:
          "Role, stack, location and authorization constraints agreed up front.",
        icon: "briefcase",
      },
    ],
    steps: [
      {
        title: "Brief",
        description:
          "Role, stack, seniority, location, work authorization and timeline.",
      },
      {
        title: "Source & screen",
        description:
          "Active search plus our candidate pipeline, with technical filters applied.",
      },
      {
        title: "Present",
        description: "A short shortlist with context, not a résumé flood.",
      },
      {
        title: "Close & support",
        description:
          "Interview coordination, offer guidance and first-ninety-day check-ins.",
      },
    ],
    faqs: staffingFaqs,
    image: "staffing",
  },
  {
    slug: "canada-it-staffing",
    title: "Canada IT staffing with cross-border clarity",
    eyebrow: "Staffing & Recruitment",
    summary:
      "Technical hiring across Canadian markets, with attention to local compliance and the realities of cross-border teams that span the US and Canada.",
    audience:
      "Canadian employers and US companies building Canadian pods who need engineers, QA and cloud talent without a long agency shuffle.",
    outcomes: [
      "Candidates screened for Canadian work eligibility",
      "Role briefs that account for provincial and remote norms",
      "Coordination with US-side stakeholders when teams span borders",
      "Clear timelines and feedback loops",
    ],
    highlights: [
      {
        title: "Local awareness",
        description:
          "Hiring norms and talent pools across major Canadian tech markets.",
        icon: "users",
      },
      {
        title: "Cross-border teams",
        description:
          "We keep US and Canadian stakeholders aligned on the same brief.",
        icon: "handshake",
      },
      {
        title: "Technical depth",
        description:
          "Screening that matches the stack, not just the job title.",
        icon: "code",
      },
    ],
    steps: [
      {
        title: "Align on the brief",
        description:
          "Location, compensation band, stack and must-have experience.",
      },
      {
        title: "Build the shortlist",
        description:
          "Sourcing against Canadian talent pools and eligible movers.",
      },
      {
        title: "Interview & decide",
        description: "Structured feedback so decisions do not stall.",
      },
      {
        title: "Onboard",
        description:
          "Handoff that includes context your team will actually use.",
      },
    ],
    faqs: staffingFaqs,
    image: "staffing",
  },
  {
    slug: "talent-acquisition",
    title: "Talent acquisition as a managed function",
    eyebrow: "Staffing & Recruitment",
    summary:
      "End-to-end recruitment when you need more than a single req filled, pipelines, employer branding support and hiring process design for growing tech teams.",
    audience:
      "Companies scaling engineering or product orgs that lack an in-house TA team, or need surge capacity without a permanent headcount.",
    outcomes: [
      "Hiring process mapped end to end",
      "Consistent candidate experience across roles",
      "Pipeline reporting you can act on",
      "Knowledge transfer if you later hire internal TA",
    ],
    highlights: [
      {
        title: "Managed pipelines",
        description: "We own sourcing through offer for the roles in scope.",
        icon: "layers",
      },
      {
        title: "Hiring manager coaching",
        description: "Interview loops that measure the right things.",
        icon: "target",
      },
      {
        title: "Transparent reporting",
        description: "Weekly visibility into funnel health and blockers.",
        icon: "bar-chart-3",
      },
    ],
    steps: [
      {
        title: "Audit",
        description:
          "Current process, open roles and where candidates drop off.",
      },
      {
        title: "Design",
        description: "Scorecards, stages and ownership for each step.",
      },
      {
        title: "Run",
        description:
          "Active sourcing and coordination against the agreed SLAs.",
      },
      {
        title: "Review",
        description:
          "Retrospectives that improve the next cycle, not just fill a seat.",
      },
    ],
    faqs: staffingFaqs,
    image: "employers",
  },
  {
    slug: "website-development",
    title: "Website development that earns its keep",
    eyebrow: "Software Development",
    summary:
      "Marketing sites and web platforms built to convert, fast, accessible and maintainable, without the template look your competitors already shipped.",
    audience:
      "Companies that need a credible web presence or a product-facing site that can grow with the business.",
    outcomes: [
      "Clear information architecture and conversion paths",
      "Performance and accessibility built in, not bolted on",
      "CMS or code handoff your team can own",
      "Design that matches your brand rather than a generic kit",
    ],
    highlights: [
      {
        title: "Conversion-first",
        description:
          "Structure and copy hierarchy aimed at the action that matters.",
        icon: "target",
      },
      {
        title: "Modern stack",
        description:
          "Next.js and similar tooling when the product warrants it.",
        icon: "code",
      },
      {
        title: "Maintainable delivery",
        description: "You leave with something a future engineer can extend.",
        icon: "layers",
      },
    ],
    steps: [
      {
        title: "Discovery",
        description: "Goals, audiences, constraints and success metrics.",
      },
      {
        title: "Design & build",
        description: "Iterative delivery with staged reviews.",
      },
      {
        title: "Launch",
        description: "SEO basics, analytics hooks and a clean go-live.",
      },
      {
        title: "Support",
        description: "Optional retainer for iteration after launch.",
      },
    ],
    faqs: deliveryFaqs,
    image: "software",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile apps for iOS and Android",
    eyebrow: "Software Development",
    summary:
      "Native and cross-platform mobile applications with a product mindset, usable interfaces, reliable releases and a path to the stores that does not surprise you at the end.",
    audience:
      "Teams launching a first app or rebuilding one that has outgrown its original stack.",
    outcomes: [
      "Platform strategy chosen for your constraints, not fashion",
      "UX that respects mobile patterns",
      "CI-backed release process",
      "Store submission support",
    ],
    highlights: [
      {
        title: "Native & cross-platform",
        description:
          "Swift/Kotlin or Flutter/React Native when the product fits.",
        icon: "smartphone",
      },
      {
        title: "Quality bar",
        description:
          "Automated checks and device coverage before users find the bugs.",
        icon: "shield-check",
      },
      {
        title: "Product partnership",
        description: "We push back on scope that will sink the launch date.",
        icon: "compass",
      },
    ],
    steps: [
      {
        title: "Product brief",
        description: "Users, journeys and must-have vs later.",
      },
      {
        title: "Build in slices",
        description: "Vertical slices you can demo early.",
      },
      {
        title: "Harden",
        description: "Testing, performance and store compliance.",
      },
      { title: "Ship & iterate", description: "Release, measure, improve." },
    ],
    faqs: deliveryFaqs,
    image: "mobile",
  },
  {
    slug: "customized-platforms",
    title: "Custom platforms for how your business actually works",
    eyebrow: "Software Development",
    summary:
      "Internal tools and bespoke business systems, the software that never fits a SaaS template but still needs to be reliable, documented and owned.",
    audience:
      "Operations, product and engineering leaders who need workflow software tailored to their process.",
    outcomes: [
      "Requirements captured from the people who do the work",
      "Architecture that can grow without a rewrite in year two",
      "Role-based access and auditability where it matters",
      "Training and documentation for operators",
    ],
    highlights: [
      {
        title: "Process-first design",
        description: "We model the workflow before we pick a framework.",
        icon: "clipboard-check",
      },
      {
        title: "Integration-aware",
        description: "APIs, data sync and the systems you already run.",
        icon: "layers",
      },
      {
        title: "Long-term ownership",
        description: "Code and docs your team can maintain after we step back.",
        icon: "handshake",
      },
    ],
    steps: [
      {
        title: "Map the work",
        description: "Observe the process, not just the wish list.",
      },
      { title: "Prototype", description: "Validate the risky bits early." },
      { title: "Build & integrate", description: "Ship usable increments." },
      {
        title: "Handoff",
        description: "Runbooks, access and knowledge transfer.",
      },
    ],
    faqs: deliveryFaqs,
    image: "workspace",
  },
  {
    slug: "manual-testing",
    title: "Manual testing that finds what automation misses",
    eyebrow: "QA Services",
    summary:
      "Exploratory and regression testing by people who understand product risk, not a checkbox script run once and forgotten.",
    audience:
      "Product teams preparing for a release, or companies without dedicated QA who still need a real pass before customers see the build.",
    outcomes: [
      "Risk-based test plans",
      "Clear defect reports with reproduction steps",
      "Regression coverage for critical paths",
      "Recommendations on what to automate next",
    ],
    highlights: [
      {
        title: "Exploratory depth",
        description: "We look for the failure modes users will hit.",
        icon: "user-search",
      },
      {
        title: "Release readiness",
        description: "Go / no-go evidence your stakeholders can trust.",
        icon: "shield-check",
      },
      {
        title: "Human judgment",
        description: "Usability and edge cases that scripts skip.",
        icon: "clipboard-check",
      },
    ],
    steps: [
      {
        title: "Scope risk",
        description: "Critical journeys and known fragile areas.",
      },
      {
        title: "Execute",
        description: "Structured exploratory and scripted passes.",
      },
      { title: "Report", description: "Defects prioritized by user impact." },
      {
        title: "Retest",
        description: "Verify fixes before the release window closes.",
      },
    ],
    faqs: deliveryFaqs,
    image: "qa",
  },
  {
    slug: "automation-testing",
    title: "Automation testing that survives the next sprint",
    eyebrow: "QA Services",
    summary:
      "Durable automated suites that run on every commit, focused on the paths that protect revenue, not a brittle maze that fails for weather.",
    audience:
      "Engineering teams that need CI-ready coverage without a year-long framework project.",
    outcomes: [
      "Framework choice matched to your stack",
      "Stable selectors and resilient waits",
      "CI integration with useful failure signals",
      "Maintenance plan so the suite does not rot",
    ],
    highlights: [
      {
        title: "CI-native",
        description: "Suites designed to run where your code already builds.",
        icon: "code",
      },
      {
        title: "Maintainability",
        description:
          "Page objects or equivalent patterns your team can extend.",
        icon: "layers",
      },
      {
        title: "Signal over noise",
        description: "Fewer flaky tests, clearer failures.",
        icon: "target",
      },
    ],
    steps: [
      {
        title: "Select critical paths",
        description: "Automate what protects users and revenue.",
      },
      {
        title: "Build the framework",
        description: "Structure, conventions and first suites.",
      },
      {
        title: "Wire into CI",
        description: "Gates that developers will actually respect.",
      },
      {
        title: "Hand over",
        description: "Docs and pairing so ownership sticks.",
      },
    ],
    faqs: deliveryFaqs,
    image: "qa",
  },
  {
    slug: "api-testing",
    title: "API testing for contracts that stay honest",
    eyebrow: "QA Services",
    summary:
      "Contract, integration and security-minded API checks so services fail in the lab, not in production.",
    audience:
      "Teams shipping microservices or public APIs who need confidence beyond happy-path Postman clicks.",
    outcomes: [
      "Contract tests against agreed schemas",
      "Negative and auth cases covered",
      "Performance smoke checks where useful",
      "Reports that engineers can act on",
    ],
    highlights: [
      {
        title: "Contract first",
        description: "Catch breaking changes before consumers do.",
        icon: "file-check",
      },
      {
        title: "Security awareness",
        description: "Auth, authorization and injection basics in scope.",
        icon: "shield-check",
      },
      {
        title: "Automation-ready",
        description: "Suites that plug into your pipeline.",
        icon: "code",
      },
    ],
    steps: [
      {
        title: "Inventory APIs",
        description: "Endpoints, consumers and risk.",
      },
      { title: "Design cases", description: "Happy, sad and abusive paths." },
      {
        title: "Automate",
        description: "Repeatable suites with clear assertions.",
      },
      {
        title: "Monitor",
        description: "Optional ongoing smoke against staging or prod.",
      },
    ],
    faqs: deliveryFaqs,
    image: "qa",
  },
  {
    slug: "mobile-app-testing",
    title: "Mobile app testing across real devices",
    eyebrow: "QA Services",
    summary:
      "Functional, usability and regression coverage on real OS versions, because emulators alone do not catch what your users will.",
    audience:
      "Product teams shipping iOS and Android apps who need device coverage without building a lab overnight.",
    outcomes: [
      "Device and OS matrix agreed up front",
      "Gesture, offline and interrupt scenarios",
      "Store guideline sanity checks",
      "Clear severity ratings on defects",
    ],
    highlights: [
      {
        title: "Real devices",
        description: "Coverage beyond the latest flagship emulator.",
        icon: "smartphone",
      },
      {
        title: "Release cycles",
        description: "Fits into your beta and store submission calendar.",
        icon: "clipboard-check",
      },
      {
        title: "Automation options",
        description: "Manual first, automate the stable paths next.",
        icon: "layers",
      },
    ],
    steps: [
      {
        title: "Matrix",
        description: "Devices, OS versions and locales that matter.",
      },
      { title: "Execute", description: "Functional and exploratory passes." },
      { title: "Report", description: "Repro steps with device context." },
      {
        title: "Verify",
        description: "Retest fixed builds before submission.",
      },
    ],
    faqs: deliveryFaqs,
    image: "mobile",
  },
  {
    slug: "load-and-performance-testing",
    title: "Load and performance testing before your users find the ceiling",
    eyebrow: "QA Services",
    summary:
      "Find throughput limits, slow endpoints and brittle dependencies under load, with reports that tell engineering where to look next.",
    audience:
      "Teams approaching a launch, sale, or migration who need evidence the system will hold.",
    outcomes: [
      "Realistic load models from your traffic patterns",
      "Bottlenecks identified with evidence",
      "Baselines you can compare across releases",
      "Recommendations prioritized by impact",
    ],
    highlights: [
      {
        title: "Realistic models",
        description: "Scenarios based on how people actually use the product.",
        icon: "bar-chart-3",
      },
      {
        title: "Actionable reports",
        description: "Not just charts, next steps for engineering.",
        icon: "file-text",
      },
      {
        title: "Repeatable runs",
        description: "Scripts you can re-run before the next big event.",
        icon: "layers",
      },
    ],
    steps: [
      {
        title: "Define goals",
        description: "SLAs, peak expectations and critical journeys.",
      },
      {
        title: "Script & baseline",
        description: "Establish current performance.",
      },
      { title: "Stress", description: "Push past expected load deliberately." },
      {
        title: "Remediate",
        description: "Partner on fixes and verify improvements.",
      },
    ],
    faqs: deliveryFaqs,
    image: "cloud",
  },
  {
    slug: "devops",
    title: "DevOps that makes releases routine",
    eyebrow: "Cloud Services",
    summary:
      "CI/CD, infrastructure as code and release engineering so shipping stops being a weekend activity.",
    audience:
      "Engineering leaders tired of fragile deploy scripts and environments that only one person understands.",
    outcomes: [
      "Pipelines that build, test and deploy with clear gates",
      "Infrastructure expressed as code",
      "Observability basics wired in",
      "Runbooks for the failures that will still happen",
    ],
    highlights: [
      {
        title: "CI/CD",
        description: "From commit to environment without tribal knowledge.",
        icon: "code",
      },
      {
        title: "IaC",
        description: "Reproducible environments instead of snowflake servers.",
        icon: "cloud",
      },
      {
        title: "Release confidence",
        description: "Rollbacks and health checks as first-class steps.",
        icon: "shield-check",
      },
    ],
    steps: [
      {
        title: "Assess",
        description: "Current pipeline, env drift and pain points.",
      },
      {
        title: "Design",
        description: "Target architecture and tooling choices.",
      },
      {
        title: "Implement",
        description: "Pipelines, IaC and progressive delivery.",
      },
      {
        title: "Enable",
        description: "Train the team that will own it Monday morning.",
      },
    ],
    faqs: deliveryFaqs,
    image: "cloud",
  },
  {
    slug: "on-demand-cloud",
    title: "On-demand cloud: provision, migrate, right-size",
    eyebrow: "Cloud Services",
    summary:
      "Cloud environments that match what you actually run, migrations, cost control and architecture that does not surprise finance at the end of the month.",
    audience:
      "Teams moving workloads to the cloud, or already there and watching bills climb without a clear owner.",
    outcomes: [
      "Architecture aligned to workload, not vendor slides",
      "Migration plans with cutover criteria",
      "Cost visibility and right-sizing recommendations",
      "Security baselines (identity, network, secrets)",
    ],
    highlights: [
      {
        title: "Migration paths",
        description: "Lift-and-improve with risk called out early.",
        icon: "cloud",
      },
      {
        title: "Cost discipline",
        description: "Idle resources and oversized instances get names.",
        icon: "wallet",
      },
      {
        title: "Secure defaults",
        description: "Access and network patterns that travel with the stack.",
        icon: "shield-check",
      },
    ],
    steps: [
      {
        title: "Discover",
        description: "Workloads, dependencies and constraints.",
      },
      { title: "Architect", description: "Target design and cost model." },
      {
        title: "Migrate / build",
        description: "Phased delivery with rollback plans.",
      },
      { title: "Optimize", description: "Right-size and document ownership." },
    ],
    faqs: deliveryFaqs,
    image: "cloud",
  },
  {
    slug: "cover-letter-examples",
    title: "Cover letter examples that sound like a person",
    eyebrow: "Supporting Partner",
    summary:
      "Templates and patterns for cover letters that hiring managers finish reading, specific, concise and free of the phrases every applicant already used.",
    audience:
      "Candidates who need a starting structure, not a generic paragraph generator.",
    outcomes: [
      "Role-specific structure you can reuse",
      "Examples for career change and location moves",
      "Guidance on length and tone",
      "What to cut before you hit send",
    ],
    highlights: [
      {
        title: "Pattern library",
        description: "Openings, proof paragraphs and closes that work.",
        icon: "file-text",
      },
      {
        title: "Honest samples",
        description:
          "Clearly labeled examples, not fabricated employer stories.",
        icon: "file-check",
      },
      {
        title: "Pair with the program",
        description:
          "Best used alongside a rewritten resume and outreach plan.",
        icon: "send",
      },
    ],
    steps: [
      {
        title: "Pick the pattern",
        description: "Match the letter type to your situation.",
      },
      {
        title: "Fill with proof",
        description: "Replace placeholders with one or two concrete outcomes.",
      },
      {
        title: "Trim",
        description: "Cut anything a hiring manager has read a hundred times.",
      },
    ],
    faqs: [
      {
        question: "Are these real letters from placed candidates?",
        answer:
          "No. They are instructional examples. We do not invent employer names or outcomes. Your letter should use your own facts.",
      },
      {
        question: "Can you write the letter for me?",
        answer:
          "Yes, as part of the placement program. The templates here are for self-serve structure.",
      },
    ],
    image: "candidates",
    ctaBandTitle: "Want a letter built for a real role?",
    ctaBandIntro:
      "In the placement program we rewrite materials against the jobs you are actually pursuing.",
  },
  {
    slug: "sample-resumes",
    title: "Sample resumes built for ATS and humans",
    eyebrow: "Supporting Partner",
    summary:
      "ATS-ready resume formats by role and seniority, structure and section patterns, clearly marked as samples so you rewrite them with your own experience.",
    audience:
      "Candidates who need a clean format before investing in a full rewrite.",
    outcomes: [
      "Formats that parse cleanly in common ATS tools",
      "Section order that serves technical roles",
      "Guidance on metrics and project bullets",
      "What to avoid (tables, headers that hide contact info)",
    ],
    highlights: [
      {
        title: "ATS-aware layout",
        description: "Simple structure that survives parsers.",
        icon: "file-check",
      },
      {
        title: "Role families",
        description: "Patterns for engineering, QA, data and cloud.",
        icon: "layers",
      },
      {
        title: "Labeled samples",
        description: "Examples for learning, not fabricated careers.",
        icon: "file-text",
      },
    ],
    steps: [
      {
        title: "Choose a format",
        description: "Match seniority and role family.",
      },
      {
        title: "Rewrite bullets",
        description: "Outcomes and scope, not duty lists.",
      },
      {
        title: "Validate",
        description: "Plain-text paste test and a human read-through.",
      },
    ],
    faqs: [
      {
        question: "Can I submit these samples as my resume?",
        answer:
          "No. They are structural examples. Using them unchanged is both ineffective and dishonest. Replace every line with your own work.",
      },
      {
        question: "Do you offer a full resume rewrite?",
        answer:
          "Yes. The placement program includes an ATS-optimized rewrite tailored to your target roles.",
      },
    ],
    image: "candidates",
    ctaBandTitle: "Need a resume that clears ATS and holds attention?",
    ctaBandIntro:
      "We rebuild resumes as part of the placement program, structure, keywords and proof, written for a real reader.",
  },
  {
    slug: "referral-program",
    title: "Referral program: share InfinitCore, earn a bonus",
    eyebrow: "Referral Program",
    summary:
      "Know someone in India who needs a serious placement partner? Refer them. When they enroll, you receive a referral bonus, no cap on how many people you can refer.",
    audience:
      "Alumni, current candidates and anyone in your network who wants to recommend a program they trust.",
    outcomes: [
      "Simple referral process",
      "Bonus paid after successful enrollment",
      "No limit on referral count",
      "We handle the conversation with your referral",
    ],
    highlights: [
      {
        title: "Share",
        description: "Introduce someone who fits the program.",
        icon: "send",
      },
      {
        title: "They enroll",
        description: "We qualify and onboard them properly.",
        icon: "clipboard-check",
      },
      {
        title: "You earn",
        description: "Referral bonus once enrollment completes.",
        icon: "gift",
      },
    ],
    steps: [
      {
        title: "Refer",
        description: "Send them our way or introduce us by email.",
      },
      {
        title: "We qualify",
        description: "Eligibility and fit conversation with the candidate.",
      },
      {
        title: "Bonus",
        description: "You receive the referral bonus after they enroll.",
      },
    ],
    faqs: [
      {
        question: "Who counts as a valid referral?",
        answer:
          "Someone new to InfinitCore who enrolls in the India placement program. Details are confirmed when you refer.",
      },
      {
        question: "Is there a cap?",
        answer: "No. Refer as many eligible people as you like.",
      },
    ],
    image: "referral",
    ctaLabel: "Start a referral",
    ctaBandTitle: "Have someone in mind?",
    ctaBandIntro:
      "Tell us who you are referring and we will take it from there. The bonus terms are shared up front, no surprises.",
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((p) => p.slug === slug);
}

export const serviceSlugs = servicePages.map((p) => p.slug);
