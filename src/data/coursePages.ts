import type { ImageKey } from "./images";

export type CourseModule = {
  title: string;
  description: string;
  topics: string[];
};

export type CourseHighlight = {
  title: string;
  description: string;
  icon: string;
};

export type CoursePage = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  audience: string;
  image: ImageKey;
  highlights: CourseHighlight[];
  modules: CourseModule[];
  faqs: { question: string; answer: string }[];
};

export const coursePages: CoursePage[] = [
  {
    slug: "devops",
    title: "DevOps",
    category: "Cloud & DevOps",
    summary:
      "Instructor-led DevOps training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into DevOps roles, including candidates in India preparing for India tech interviews.",
    image: "cloud",
    highlights: [],
    modules: [
      {
        title: "Linux & shell fundamentals",
        description:
          "Practical coverage of linux & shell fundamentals with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "CI/CD pipelines",
        description:
          "Practical coverage of ci/cd pipelines with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Containers & orchestration",
        description:
          "Practical coverage of containers & orchestration with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Infrastructure as code",
        description:
          "Practical coverage of infrastructure as code with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Observability & incident basics",
        description:
          "Practical coverage of observability & incident basics with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting DevOps roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "cyber-security",
    title: "Cyber Security",
    category: "Cloud & DevOps",
    summary:
      "Instructor-led Cyber Security training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Cyber Security roles, including candidates in India preparing for India tech interviews.",
    image: "cloud",
    highlights: [],
    modules: [
      {
        title: "Threat landscape & risk",
        description:
          "Practical coverage of threat landscape & risk with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Identity & access",
        description:
          "Practical coverage of identity & access with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Network security basics",
        description:
          "Practical coverage of network security basics with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "AppSec & secure SDLC",
        description:
          "Practical coverage of appsec & secure sdlc with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Incident response drills",
        description:
          "Practical coverage of incident response drills with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Cyber Security roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "manual-testing-qa",
    title: "Manual Testing (QA)",
    category: "QA & Testing",
    summary:
      "Instructor-led Manual Testing (QA) training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Manual Testing (QA) roles, including candidates in India preparing for India tech interviews.",
    image: "qa",
    highlights: [],
    modules: [
      {
        title: "Test design techniques",
        description:
          "Practical coverage of test design techniques with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Exploratory testing",
        description:
          "Practical coverage of exploratory testing with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Defect reporting",
        description:
          "Practical coverage of defect reporting with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Regression strategy",
        description:
          "Practical coverage of regression strategy with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Release readiness",
        description:
          "Practical coverage of release readiness with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Manual Testing (QA) roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "automation-testing",
    title: "Automation Testing",
    category: "QA & Testing",
    summary:
      "Instructor-led Automation Testing training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Automation Testing roles, including candidates in India preparing for India tech interviews.",
    image: "qa",
    highlights: [],
    modules: [
      {
        title: "Framework foundations",
        description:
          "Practical coverage of framework foundations with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "UI automation",
        description:
          "Practical coverage of ui automation with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "API automation",
        description:
          "Practical coverage of api automation with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "CI integration",
        description:
          "Practical coverage of ci integration with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Flake reduction",
        description:
          "Practical coverage of flake reduction with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Automation Testing roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "android-app-development",
    title: "Android App Development",
    category: "Mobile",
    summary:
      "Instructor-led Android App Development training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Android App Development roles, including candidates in India preparing for India tech interviews.",
    image: "mobile",
    highlights: [],
    modules: [
      {
        title: "Kotlin & Android basics",
        description:
          "Practical coverage of kotlin & android basics with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "UI & navigation",
        description:
          "Practical coverage of ui & navigation with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Networking & persistence",
        description:
          "Practical coverage of networking & persistence with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Testing on device",
        description:
          "Practical coverage of testing on device with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Play Store readiness",
        description:
          "Practical coverage of play store readiness with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Android App Development roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "flutter-app-development",
    title: "Flutter App Development",
    category: "Mobile",
    summary:
      "Instructor-led Flutter App Development training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Flutter App Development roles, including candidates in India preparing for India tech interviews.",
    image: "mobile",
    highlights: [],
    modules: [
      {
        title: "Dart & Flutter basics",
        description:
          "Practical coverage of dart & flutter basics with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Widgets & state",
        description:
          "Practical coverage of widgets & state with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "API integration",
        description:
          "Practical coverage of api integration with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Platform channels",
        description:
          "Practical coverage of platform channels with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Store release",
        description:
          "Practical coverage of store release with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Flutter App Development roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "ios-app-development",
    title: "iOS App Development",
    category: "Mobile",
    summary:
      "Instructor-led iOS App Development training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into iOS App Development roles, including candidates in India preparing for India tech interviews.",
    image: "mobile",
    highlights: [],
    modules: [
      {
        title: "Swift fundamentals",
        description:
          "Practical coverage of swift fundamentals with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "UIKit/SwiftUI UI",
        description:
          "Practical coverage of uikit/swiftui ui with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Networking & data",
        description:
          "Practical coverage of networking & data with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Testing & debugging",
        description:
          "Practical coverage of testing & debugging with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "App Store submission",
        description:
          "Practical coverage of app store submission with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting iOS App Development roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "data-analyst",
    title: "Data Analyst",
    category: "Data & AI",
    summary:
      "Instructor-led Data Analyst training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Data Analyst roles, including candidates in India preparing for India tech interviews.",
    image: "data",
    highlights: [],
    modules: [
      {
        title: "SQL for analysis",
        description:
          "Practical coverage of sql for analysis with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Spreadsheet & BI basics",
        description:
          "Practical coverage of spreadsheet & bi basics with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Stats intuition",
        description:
          "Practical coverage of stats intuition with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Dashboards",
        description:
          "Practical coverage of dashboards with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Stakeholder storytelling",
        description:
          "Practical coverage of stakeholder storytelling with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Data Analyst roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "database-administrator",
    title: "Database Administrator",
    category: "Data & AI",
    summary:
      "Instructor-led Database Administrator training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Database Administrator roles, including candidates in India preparing for India tech interviews.",
    image: "data",
    highlights: [],
    modules: [
      {
        title: "Relational fundamentals",
        description:
          "Practical coverage of relational fundamentals with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Performance & indexing",
        description:
          "Practical coverage of performance & indexing with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Backup & recovery",
        description:
          "Practical coverage of backup & recovery with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Security & access",
        description:
          "Practical coverage of security & access with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Operations playbooks",
        description:
          "Practical coverage of operations playbooks with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Database Administrator roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "data-science",
    title: "Data Science",
    category: "Data & AI",
    summary:
      "Instructor-led Data Science training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Data Science roles, including candidates in India preparing for India tech interviews.",
    image: "data",
    highlights: [],
    modules: [
      {
        title: "Python for data",
        description:
          "Practical coverage of python for data with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Feature engineering",
        description:
          "Practical coverage of feature engineering with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Classical ML models",
        description:
          "Practical coverage of classical ml models with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Evaluation & bias",
        description:
          "Practical coverage of evaluation & bias with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Project delivery",
        description:
          "Practical coverage of project delivery with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Data Science roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "machine-learning",
    title: "Machine Learning",
    category: "Data & AI",
    summary:
      "Instructor-led Machine Learning training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Machine Learning roles, including candidates in India preparing for India tech interviews.",
    image: "data",
    highlights: [],
    modules: [
      {
        title: "ML workflow",
        description:
          "Practical coverage of ml workflow with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Supervised learning",
        description:
          "Practical coverage of supervised learning with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Model evaluation",
        description:
          "Practical coverage of model evaluation with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Deployment basics",
        description:
          "Practical coverage of deployment basics with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Monitoring drift",
        description:
          "Practical coverage of monitoring drift with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Machine Learning roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "data-engineer",
    title: "Data Engineer",
    category: "Data & AI",
    summary:
      "Instructor-led Data Engineer training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Data Engineer roles, including candidates in India preparing for India tech interviews.",
    image: "data",
    highlights: [],
    modules: [
      {
        title: "Pipelines & ETL",
        description:
          "Practical coverage of pipelines & etl with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Warehousing concepts",
        description:
          "Practical coverage of warehousing concepts with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Orchestration",
        description:
          "Practical coverage of orchestration with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Data quality",
        description:
          "Practical coverage of data quality with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Cloud data services",
        description:
          "Practical coverage of cloud data services with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Data Engineer roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "tableau",
    title: "Tableau",
    category: "Data & AI",
    summary:
      "Instructor-led Tableau training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Tableau roles, including candidates in India preparing for India tech interviews.",
    image: "data",
    highlights: [],
    modules: [
      {
        title: "Data connections",
        description:
          "Practical coverage of data connections with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Visual best practices",
        description:
          "Practical coverage of visual best practices with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Calculations",
        description:
          "Practical coverage of calculations with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Dashboards",
        description:
          "Practical coverage of dashboards with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Sharing & governance",
        description:
          "Practical coverage of sharing & governance with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Tableau roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "power-bi",
    title: "Power BI",
    category: "Data & AI",
    summary:
      "Instructor-led Power BI training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Power BI roles, including candidates in India preparing for India tech interviews.",
    image: "data",
    highlights: [],
    modules: [
      {
        title: "Power Query",
        description:
          "Practical coverage of power query with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Data modeling",
        description:
          "Practical coverage of data modeling with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "DAX essentials",
        description:
          "Practical coverage of dax essentials with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Reports & dashboards",
        description:
          "Practical coverage of reports & dashboards with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Workspace practices",
        description:
          "Practical coverage of workspace practices with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Power BI roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "ui-ux",
    title: "UI/UX Design",
    category: "Full Stack & UI",
    summary:
      "Instructor-led UI/UX Design training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into UI/UX Design roles, including candidates in India preparing for India tech interviews.",
    image: "software",
    highlights: [],
    modules: [
      {
        title: "Research basics",
        description:
          "Practical coverage of research basics with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Flows & wireframes",
        description:
          "Practical coverage of flows & wireframes with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Visual systems",
        description:
          "Practical coverage of visual systems with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Prototyping",
        description:
          "Practical coverage of prototyping with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Handoff to eng",
        description:
          "Practical coverage of handoff to eng with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting UI/UX Design roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "dotnet-core-full-stack",
    title: ".NET Core Full Stack",
    category: "Full Stack & UI",
    summary:
      "Instructor-led .NET Core Full Stack training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into .NET Core Full Stack roles, including candidates in India preparing for India tech interviews.",
    image: "software",
    highlights: [],
    modules: [
      {
        title: "C# & .NET Core",
        description:
          "Practical coverage of c# & .net core with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "ASP.NET APIs",
        description:
          "Practical coverage of asp.net apis with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Frontend integration",
        description:
          "Practical coverage of frontend integration with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Auth & data",
        description:
          "Practical coverage of auth & data with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Deploy & observe",
        description:
          "Practical coverage of deploy & observe with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting .NET Core Full Stack roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "java-full-stack",
    title: "Java Full Stack",
    category: "Full Stack & UI",
    summary:
      "Instructor-led Java Full Stack training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Java Full Stack roles, including candidates in India preparing for India tech interviews.",
    image: "software",
    highlights: [],
    modules: [
      {
        title: "Java fundamentals",
        description:
          "Practical coverage of java fundamentals with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Spring ecosystem",
        description:
          "Practical coverage of spring ecosystem with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Frontend pairing",
        description:
          "Practical coverage of frontend pairing with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Persistence",
        description:
          "Practical coverage of persistence with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Production basics",
        description:
          "Practical coverage of production basics with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Java Full Stack roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "python-web",
    title: "Python Web",
    category: "Full Stack & UI",
    summary:
      "Instructor-led Python Web training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Python Web roles, including candidates in India preparing for India tech interviews.",
    image: "software",
    highlights: [],
    modules: [
      {
        title: "Python fluency",
        description:
          "Practical coverage of python fluency with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Web frameworks",
        description:
          "Practical coverage of web frameworks with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "APIs & auth",
        description:
          "Practical coverage of apis & auth with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Databases",
        description:
          "Practical coverage of databases with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Deploying services",
        description:
          "Practical coverage of deploying services with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Python Web roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "angular",
    title: "Angular",
    category: "Full Stack & UI",
    summary:
      "Instructor-led Angular training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Angular roles, including candidates in India preparing for India tech interviews.",
    image: "software",
    highlights: [],
    modules: [
      {
        title: "TypeScript & Angular",
        description:
          "Practical coverage of typescript & angular with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Components & RxJS",
        description:
          "Practical coverage of components & rxjs with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Routing & forms",
        description:
          "Practical coverage of routing & forms with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "State patterns",
        description:
          "Practical coverage of state patterns with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Testing & build",
        description:
          "Practical coverage of testing & build with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Angular roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "react-js",
    title: "React JS",
    category: "Full Stack & UI",
    summary:
      "Instructor-led React JS training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into React JS roles, including candidates in India preparing for India tech interviews.",
    image: "software",
    highlights: [],
    modules: [
      {
        title: "Modern React",
        description:
          "Practical coverage of modern react with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Hooks & state",
        description:
          "Practical coverage of hooks & state with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Routing & data",
        description:
          "Practical coverage of routing & data with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Testing",
        description:
          "Practical coverage of testing with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Production builds",
        description:
          "Practical coverage of production builds with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting React JS roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "mern-stack",
    title: "MERN Stack",
    category: "Full Stack & UI",
    summary:
      "Instructor-led MERN Stack training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into MERN Stack roles, including candidates in India preparing for India tech interviews.",
    image: "software",
    highlights: [],
    modules: [
      {
        title: "MongoDB modeling",
        description:
          "Practical coverage of mongodb modeling with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Express APIs",
        description:
          "Practical coverage of express apis with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "React UI",
        description:
          "Practical coverage of react ui with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Node services",
        description:
          "Practical coverage of node services with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "End-to-end project",
        description:
          "Practical coverage of end-to-end project with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting MERN Stack roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "business-analyst",
    title: "Business Analyst",
    category: "Product & Agile",
    summary:
      "Instructor-led Business Analyst training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Business Analyst roles, including candidates in India preparing for India tech interviews.",
    image: "employers",
    highlights: [],
    modules: [
      {
        title: "Requirements craft",
        description:
          "Practical coverage of requirements craft with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Process mapping",
        description:
          "Practical coverage of process mapping with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Stakeholder mgmt",
        description:
          "Practical coverage of stakeholder mgmt with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Acceptance criteria",
        description:
          "Practical coverage of acceptance criteria with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Tooling & docs",
        description:
          "Practical coverage of tooling & docs with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Business Analyst roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "project-manager",
    title: "Project Manager",
    category: "Product & Agile",
    summary:
      "Instructor-led Project Manager training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Project Manager roles, including candidates in India preparing for India tech interviews.",
    image: "employers",
    highlights: [],
    modules: [
      {
        title: "Delivery frameworks",
        description:
          "Practical coverage of delivery frameworks with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Planning & risk",
        description:
          "Practical coverage of planning & risk with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Communication",
        description:
          "Practical coverage of communication with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Metrics",
        description:
          "Practical coverage of metrics with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Stakeholder leadership",
        description:
          "Practical coverage of stakeholder leadership with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Project Manager roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "scrum-master",
    title: "Scrum Master",
    category: "Product & Agile",
    summary:
      "Instructor-led Scrum Master training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Scrum Master roles, including candidates in India preparing for India tech interviews.",
    image: "employers",
    highlights: [],
    modules: [
      {
        title: "Scrum foundations",
        description:
          "Practical coverage of scrum foundations with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Facilitation",
        description:
          "Practical coverage of facilitation with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Impediment removal",
        description:
          "Practical coverage of impediment removal with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Metrics that help",
        description:
          "Practical coverage of metrics that help with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Scaling awareness",
        description:
          "Practical coverage of scaling awareness with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Scrum Master roles who want structured practice against current market expectations.",
      },
    ],
  },
  {
    slug: "product-management",
    title: "Product Management",
    category: "Product & Agile",
    summary:
      "Instructor-led Product Management training mapped to roles employers are posting. Live sessions, portfolio work, and placement support when you are ready to interview.",
    audience:
      "Candidates building or pivoting into Product Management roles, including candidates in India preparing for India tech interviews.",
    image: "employers",
    highlights: [],
    modules: [
      {
        title: "Discovery habits",
        description:
          "Practical coverage of discovery habits with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Prioritization",
        description:
          "Practical coverage of prioritization with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Roadmaps",
        description:
          "Practical coverage of roadmaps with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Working with eng",
        description:
          "Practical coverage of working with eng with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
      {
        title: "Measuring outcomes",
        description:
          "Practical coverage of measuring outcomes with exercises you can show in an interview.",
        topics: ["Hands-on labs", "Interview angles", "Common pitfalls"],
      },
    ],
    faqs: [
      {
        question: "Is this course live or recorded?",
        answer:
          "Instructor-led and live, with recordings available afterwards for review.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We support placement through resume, outreach and interview prep. We do not promise an offer.",
      },
      {
        question: "Who should take this program?",
        answer:
          "People targeting Product Management roles who want structured practice against current market expectations.",
      },
    ],
  },
];

export function getCoursePage(slug: string): CoursePage | undefined {
  return coursePages.find((p) => p.slug === slug);
}

export const courseSlugs = coursePages.map((p) => p.slug);
