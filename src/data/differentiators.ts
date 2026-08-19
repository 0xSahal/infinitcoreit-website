export type Differentiator = {
  title: string;
  description: string;
  icon: string;
};

/**
 * Build prompt v2 §06. Four points, each a claim the company can defend
 * rather than an adjective.
 *
 * TODO(client): v2 is explicit that none of these four may ship until the
 * client confirms each is true and deliverable. "An undeliverable promise on
 * the homepage becomes a dispute in month three." Confirm before launch, or
 * delete the entry.
 */
export const differentiators: Differentiator[] = [
  {
    title: 'Both halves under one roof',
    description:
      'A client who builds with us can staff with us. One contract owner, one point of contact, no handover between vendors.',
    icon: 'handshake',
  },
  {
    title: 'Engineers screened by engineers',
    description:
      'Technical screening is run by people who write code, not by recruiters matching keywords against a job description.',
    icon: 'user-search',
  },
  {
    title: 'Shortlist turnaround in the contract',
    description:
      'Five working days to a screened shortlist, written into the agreement rather than promised in a call.',
    icon: 'target',
  },
  {
    title: 'Direct access to the people doing the work',
    description:
      'You talk to the engineers on your project. No account manager relaying questions to a team you never meet.',
    icon: 'users',
  },
];
