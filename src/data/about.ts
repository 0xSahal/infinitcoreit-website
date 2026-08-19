/**
 * Rewritten for build prompt v2.
 *
 * The v1 copy described "a paid placement program for job seekers", which
 * breaks the hard rule in v2 §3: Infinit Core IT never charges candidates, and
 * nothing on the site may imply a candidate pays a fee for any reason. It also
 * sold a dual audience, which decision D-016 retired.
 *
 * The company now sells to companies through two pillars of equal weight.
 */
export const aboutContent = {
  heroTitle: 'Two halves of the same problem',
  heroLead:
    'Infinit Core IT builds software and places engineers. Companies come to us with a product to ship or a role to fill, and often both.',
  story: [
    'Most companies with a software problem hit the same fork. Build it with a team you do not have, or hire a team you do not have time to find. Those look like two problems and get sold by two kinds of vendor, so clients end up managing an agency on one side and a recruiter on the other.',
    'We run both. On the build side our own team designs, ships and maintains the software, working with companies in the US, Canada, the UK and the Gulf. On the staffing side we source and screen engineers in India and place them with teams who need people who contribute from week one.',
    'Running both changes what we can do. A client who builds with us can staff with us, on one contract, with the same people accountable for the outcome. Nobody hands the problem across a gap.',
  ],
  values: [
    {
      title: 'Numbers over adjectives',
      description:
        'A shortlist in five working days is a commitment. "Rapid turnaround" is a sentence. We write the first kind into the contract.',
    },
    {
      title: 'Honesty as a filter',
      description:
        'We will tell you if we are not the right fit. No invented guarantees, no borrowed logos, no proof we cannot stand behind.',
    },
    {
      title: 'Engineers screening engineers',
      description:
        'The people assessing a candidate write code themselves. That is why our shortlists are short.',
    },
    {
      title: 'Candidates never pay',
      description:
        'We are paid by the companies who hire. No candidate pays us a fee, at any stage, for any reason.',
    },
  ],
  mission:
    'Give companies one place to go for the software they need built and the engineers they need to build it, in plain language, with work we can defend.',
} as const;
