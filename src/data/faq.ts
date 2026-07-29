export type FaqItem = { question: string; answer: string };

/** Seeded from questions the placement program actually has to answer. */
export const faqs: FaqItem[] = [
  {
    question: 'Who is the placement program for?',
    answer:
      'International candidates working in the US on OPT, STEM OPT or H1B who want faster access to quality interviews. If you hold a Green Card or are a US citizen, the paid placement program does not apply to you, but our staffing and training services still do.',
  },
  {
    question: 'How does the payment structure work?',
    answer:
      'The program is split across two installments rather than a single upfront fee, specifically because most international candidates are managing tight finances during a job search. The fee structure is shared in full before you enroll. There are no hidden costs or surprise charges.',
  },
  {
    question: 'What exactly is included?',
    answer:
      'A rewritten ATS-optimized resume, targeted marketing of your profile to companies that are actively hiring, access to premium and paid job platforms, direct identification of hiring managers, interview preparation and strategy, and continued support until a placement is secured.',
  },
  {
    question: 'Do you guarantee a job?',
    answer:
      'No one honestly can, and you should be cautious of anyone who does. What we commit to is that support continues until placement rather than stopping after a fixed number of introductions, and that we optimize for quality interviews rather than application volume.',
  },
  {
    question: 'How is this different from applying on my own?',
    answer:
      'Most openings that matter are filled before they reach a public job board. We work through direct relationships with founders, hiring managers and technical recruiters, and we put your profile in front of the person who actually makes the decision rather than into an application queue.',
  },
  {
    question: 'I am hiring, not job hunting. Can you help?',
    answer:
      'Yes. Alongside the candidate program we run IT staffing across the US and Canada, plus software development, QA and cloud engagement teams. Tell us the roles or the project and we will scope it from there.',
  },
  {
    question: 'How does the referral bonus work?',
    answer:
      'Share our services with someone in your network on OPT, STEM OPT or H1B. When they sign up and complete enrollment, you receive a referral bonus as appreciation. There is no cap on how many people you can refer.',
  },
  {
    question: 'Are the training programs live or recorded?',
    answer:
      'Instructor-led and live, with recordings available afterwards. Each of the twenty-five programs is mapped to a role employers are currently posting for, and the curriculum is revised against real job requirements rather than left static.',
  },
];
