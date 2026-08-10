export type Differentiator = {
  title: string;
  description: string;
  icon: string;
};

/** What the placement program actually includes. */
export const differentiators: Differentiator[] = [
  {
    title: 'Exclusive job openings',
    description:
      'Roles that never reach Indeed or LinkedIn, surfaced through direct relationships with founders, hiring managers and technical recruiters.',
    icon: 'key-round',
  },
  {
    title: 'ATS-optimized resumes',
    description:
      'Custom resume development built to clear Applicant Tracking Systems, then written to hold a human reader once it does.',
    icon: 'file-check',
  },
  {
    title: 'Targeted profile marketing',
    description:
      'Your profile promoted to companies and positions that match your skills and goals, not blasted at everything with an opening.',
    icon: 'send',
  },
  {
    title: 'Premium job portals',
    description:
      'Access to paid hiring platforms and premium job boards that individual candidates cannot reach on their own.',
    icon: 'layers',
  },
  {
    title: 'Direct hiring-manager contact',
    description:
      'Tooling that identifies the actual decision maker for a role so your application arrives as a personal introduction.',
    icon: 'user-search',
  },
  {
    title: 'Interview strategy',
    description:
      'Preparation focused on quality interviews rather than volume. Fewer applications, better conversations, faster offers.',
    icon: 'target',
  },
  {
    title: 'Support until placement',
    description:
      'We do not stop at a set number of introductions. Support continues until the placement is secured.',
    icon: 'handshake',
  },
  {
    title: 'Flexible payment structure',
    description:
      'A two-installment plan designed around the financial reality of candidates in a job search. Transparent fees, no surprise charges.',
    icon: 'wallet',
  },
];
