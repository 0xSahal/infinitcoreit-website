export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  icon: string;
};

/** The candidate journey, training through to placement and beyond. */
export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Assessment',
    description:
      'We start with where you actually are. Current skills, experience, timeline and target roles or cities, mapped against what the India market is hiring for right now.',
    icon: 'clipboard-check',
  },
  {
    number: '02',
    title: 'IT Training',
    description:
      'Instructor-led programs that close the specific gaps we found. Live sessions, real projects, and a curriculum built from current job postings rather than a syllabus written years ago.',
    icon: 'graduation-cap',
  },
  {
    number: '03',
    title: 'Resume Building',
    description:
      'Your resume rewritten to pass Applicant Tracking Systems and then hold a recruiter’s attention for the ten seconds that decide everything.',
    icon: 'file-text',
  },
  {
    number: '04',
    title: 'Interview Preparation',
    description:
      'Mock interviews, technical drills and the strategy conversation most candidates skip. You walk in knowing what the panel is measuring.',
    icon: 'message-square',
  },
  {
    number: '05',
    title: 'Placement',
    description:
      'Targeted profile marketing to companies actively hiring, direct outreach to hiring managers, and access to openings that never reach public job boards.',
    icon: 'briefcase',
  },
  {
    number: '06',
    title: 'Ongoing Support',
    description:
      'The relationship does not end at the offer letter. We stay with you through onboarding, the first ninety days, and the next move after that.',
    icon: 'life-buoy',
  },
];
