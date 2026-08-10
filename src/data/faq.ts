export type FaqItem = { question: string; answer: string };

export type FaqGroup = {
  id: string;
  title: string;
  items: FaqItem[];
};

/** Seeded from questions the placement program actually has to answer. */
export const faqs: FaqItem[] = [
  {
    question: "Who is the placement program for?",
    answer:
      "Job seekers in India who want faster access to quality tech interviews. The paid placement program is built for candidates pursuing full-time roles in the India market. Employers looking to hire, and anyone interested in training alone, can use our staffing and course offerings without enrolling in placement.",
  },
  {
    question: "How does the payment structure work?",
    answer:
      "The program is split across two installments rather than a single upfront fee, specifically because most candidates are managing tight finances during a job search. The fee structure is shared in full before you enroll. There are no hidden costs or surprise charges.",
  },
  {
    question: "What exactly is included?",
    answer:
      "A rewritten ATS-optimized resume, targeted marketing of your profile to companies that are actively hiring, access to premium and paid job platforms, direct identification of hiring managers, interview preparation and strategy, and continued support until a placement is secured.",
  },
  {
    question: "Do you guarantee a job?",
    answer:
      "No one honestly can, and you should be cautious of anyone who does. What we commit to is that support continues until placement rather than stopping after a fixed number of introductions, and that we optimize for quality interviews rather than application volume.",
  },
  {
    question: "How is this different from applying on my own?",
    answer:
      "Most openings that matter are filled before they reach a public job board. We work through direct relationships with founders, hiring managers and technical recruiters, and we put your profile in front of the person who actually makes the decision rather than into an application queue.",
  },
  {
    question: "I am hiring, not job hunting. Can you help?",
    answer:
      "Yes. Alongside the candidate program we run IT staffing across the US and Canada, plus software development, QA and cloud engagement teams. Tell us the roles or the project and we will scope it from there.",
  },
  {
    question: "How does the referral bonus work?",
    answer:
      "Share our services with someone in your network who is looking for an India tech role. When they sign up and complete enrollment in the placement program, you receive a referral bonus as appreciation. There is no cap on how many people you can refer.",
  },
  {
    question: "Are the training programs live or recorded?",
    answer:
      "Instructor-led and live, with recordings available afterwards. Each of the twenty-five programs is mapped to a role employers are currently posting for, and the curriculum is revised against real job requirements rather than left static.",
  },
];

/** Full FAQ page groups (includes landing faqs plus employer/training clusters). */
export const faqGroups: FaqGroup[] = [
  {
    id: "placement",
    title: "Placement program",
    items: faqs.slice(0, 5),
  },
  {
    id: "employers",
    title: "For employers",
    items: [
      faqs[5],
      {
        question: "Which roles do you staff?",
        answer:
          "Engineering, QA, data, cloud/DevOps and related technical roles across contract, contract-to-hire and direct hire. We also deliver software, QA and cloud teams when you need delivery capacity rather than a single hire.",
      },
      {
        question: "How do you screen candidates?",
        answer:
          "Against the brief you give us: skills, seniority, location and work authorization, with technical filters before anyone reaches your calendar. We send short shortlists with context, not resume floods.",
      },
    ],
  },
  {
    id: "training",
    title: "Training",
    items: [
      faqs[7],
      {
        question: "How do I choose a course?",
        answer:
          "Start from the role you want, not the tool that sounds newest. Browse the Online Training hub by category, then enquire. We will tell you honestly if another path fits better.",
      },
      {
        question: "Can training lead into the placement program?",
        answer:
          "Yes. Many candidates train first to close skill gaps, then move into placement support. They are separate offerings with separate terms; we will map the sequence with you.",
      },
    ],
  },
  {
    id: "referrals",
    title: "Referrals",
    items: [faqs[6]],
  },
];
