import type { ServicePage } from './servicePages';

/**
 * Pillar B, Staff. Four services, per build prompt v2 §3.
 *
 * Reuses the ServicePage shape so ServiceTemplate renders both pillars without
 * a second template.
 *
 * HARD RULE from v2 §3, applies to every string here and to any page added
 * later: Infinit Core IT never charges candidates. Nothing on this site may
 * imply a candidate pays a fee for any reason.
 *
 * Geography is India today, stated as a fact. No "coming soon", no apology.
 */
export const talentPages: ServicePage[] = [
  {
    slug: 'contract-staffing',
    title: 'Contract Staffing',
    eyebrow: 'Staff',
    summary: 'Engineers on contract, billed monthly, working as part of your team.',
    audience: 'Teams who need capacity now and do not want to open a permanent headcount.',
    outcomes: [
      'A screened shortlist within five working days',
      'Contracts, onboarding and payroll handled by us',
      'Cover that scales down when the work does',
    ],
    highlights: [
      {
        title: 'Screened by engineers',
        description:
          'Technical screening is run by people who write code, so a shortlist is short.',
        icon: 'user-search',
      },
      {
        title: 'Monthly billing',
        description: 'One invoice per month per engineer. No placement fee on top.',
        icon: 'wallet',
      },
      {
        title: 'We hold the paperwork',
        description: 'Employment, compliance and payroll sit with us, not with you.',
        icon: 'file-check',
      },
    ],
    steps: [
      { title: 'Tell us the role', description: 'Skills, seniority, budget, start date.' },
      { title: 'We shortlist', description: 'Screened candidates within five working days.' },
      { title: 'You interview', description: 'You choose who joins and when they start.' },
      { title: 'They start', description: 'We handle contracts, onboarding and payroll.' },
    ],
    faqs: [
      {
        question: 'How quickly can someone start?',
        answer:
          'A screened shortlist reaches you within five working days. Start dates depend on notice periods, which we confirm before we present anyone.',
      },
      {
        question: 'What if the engineer is not right?',
        answer:
          'Tell us early. We replace rather than argue, and the replacement terms are written into the agreement before you sign.',
      },
      {
        question: 'Where are your engineers based?',
        answer:
          'India. We are expanding to other markets, and we will say so here when that is true rather than before.',
      },
    ],
    image: 'staffing',
    ctaLabel: 'Hire engineers',
    ctaHref: '/contact?enquiry=hiring',
    indexLabel: 'All talent services',
    indexHref: '/talent',
  },
  {
    slug: 'contract-to-hire',
    title: 'Contract-to-Hire',
    eyebrow: 'Staff',
    summary: 'A trial period on contract, then you convert the engineer to your payroll.',
    audience: 'Teams who want to see someone work before committing to a permanent hire.',
    outcomes: [
      'A working trial instead of an interview guess',
      'A conversion fee agreed at the start',
      'No penalty if you decide not to convert',
    ],
    highlights: [
      {
        title: 'Try the work, not the CV',
        description: 'You judge the engineer on delivered work over an agreed period.',
        icon: 'clipboard-check',
      },
      {
        title: 'Conversion terms up front',
        description: 'The fee and the timing are set before the engagement starts.',
        icon: 'handshake',
      },
      {
        title: 'Walk away cleanly',
        description: 'If you do not convert, the contract simply ends on its date.',
        icon: 'life-buoy',
      },
    ],
    steps: [
      { title: 'Tell us the role', description: 'Skills, seniority, budget, start date.' },
      { title: 'We shortlist', description: 'Screened candidates within five working days.' },
      { title: 'Trial period', description: 'The engineer works with your team on contract.' },
      { title: 'Convert', description: 'You move them to payroll on the terms agreed at the start.' },
    ],
    faqs: [
      {
        question: 'How long is the trial?',
        answer:
          'Usually three to six months. We agree the length when we scope the role, and it is fixed in the contract.',
      },
      {
        question: 'What does conversion cost?',
        answer:
          'A one-time fee, set before the engagement begins and reduced by the time already served on contract.',
      },
    ],
    image: 'employers',
    ctaLabel: 'Hire engineers',
    ctaHref: '/contact?enquiry=hiring',
    indexLabel: 'All talent services',
    indexHref: '/talent',
  },
  {
    slug: 'permanent-placement',
    title: 'Permanent Placement',
    eyebrow: 'Staff',
    summary: 'Direct hire onto your payroll, for a one-time fee.',
    audience: 'Teams filling a permanent role who want a shortlist rather than an inbox.',
    outcomes: [
      'A screened shortlist within five working days',
      'One fee, payable on start',
      'A replacement guarantee written into the agreement',
    ],
    highlights: [
      {
        title: 'Short shortlists',
        description: 'Candidates who match the brief, not everyone who matched a keyword.',
        icon: 'user-search',
      },
      {
        title: 'One-time fee',
        description: 'Agreed before we start work, payable when the person starts.',
        icon: 'wallet',
      },
      {
        title: 'Replacement guarantee',
        description: 'If the hire does not work out inside the agreed window, we replace them.',
        icon: 'shield-check',
      },
    ],
    steps: [
      { title: 'Tell us the role', description: 'Skills, seniority, budget, start date.' },
      { title: 'We shortlist', description: 'Screened candidates within five working days.' },
      { title: 'You interview', description: 'We coordinate scheduling and feedback.' },
      { title: 'Offer and start', description: 'We support the offer through to the first day.' },
    ],
    faqs: [
      {
        question: 'What does it cost?',
        answer:
          'A percentage of first year salary, agreed in writing before we begin. The candidate never pays anything.',
      },
      {
        question: 'How long is the guarantee?',
        answer:
          'Set in the agreement before you sign. We would rather commit to a number than describe it as generous.',
      },
    ],
    image: 'office',
    ctaLabel: 'Hire engineers',
    ctaHref: '/contact?enquiry=hiring',
    indexLabel: 'All talent services',
    indexHref: '/talent',
  },
  {
    slug: 'dedicated-teams',
    title: 'Dedicated Teams',
    eyebrow: 'Staff',
    summary: 'A managed squad working as an extension of your team.',
    audience: 'Companies who need a whole function rather than one more pair of hands.',
    outcomes: [
      'A squad with the roles the work actually needs',
      'One point of contact for the whole team',
      'Capacity that changes as the roadmap does',
    ],
    highlights: [
      {
        title: 'Built around the work',
        description: 'Engineers, QA and DevOps in the mix the roadmap calls for.',
        icon: 'users',
      },
      {
        title: 'Managed by us',
        description: 'We handle delivery management so you are not running a second team.',
        icon: 'compass',
      },
      {
        title: 'Scales both ways',
        description: 'The squad grows or shrinks against the plan, on agreed notice.',
        icon: 'layers',
      },
    ],
    steps: [
      { title: 'Scope the squad', description: 'Roles, seniority and duration against your roadmap.' },
      { title: 'We assemble', description: 'Screened engineers, presented as a team.' },
      { title: 'Onboard', description: 'Access, context and working agreements in the first week.' },
      { title: 'Deliver', description: 'The squad works your process and reports into your rhythm.' },
    ],
    faqs: [
      {
        question: 'Do they work our hours?',
        answer:
          'We agree an overlap window when we scope the squad, so there is a fixed period each day when everyone is available.',
      },
      {
        question: 'Who manages the team?',
        answer:
          'We provide delivery management. Product direction stays with you, which is where it belongs.',
      },
    ],
    image: 'workspace',
    ctaLabel: 'Hire engineers',
    ctaHref: '/contact?enquiry=hiring',
    indexLabel: 'All talent services',
    indexHref: '/talent',
  },
];

export const talentSlugs = talentPages.map((page) => page.slug);

export function getTalentPage(slug: string): ServicePage | undefined {
  return talentPages.find((page) => page.slug === slug);
}
