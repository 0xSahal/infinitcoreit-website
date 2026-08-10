export type LegalSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LegalPage = {
  slug: string;
  title: string;
  summary: string;
  updated: string;
  sections: LegalSection[];
};

const contactNote =
  "Questions about this policy: email info@infinitcoreit.com. Contact details on the Contact page are the authoritative channel.";

export const legalPages: LegalPage[] = [
  {
    slug: "terms",
    title: "Terms of Use",
    summary:
      "The rules for using the INFINITCORE IT website and related online services.",
    updated: "August 4, 2026",
    sections: [
      {
        heading: "1. Agreement",
        paragraphs: [
          "By accessing infinitcoreit.com (the “Site”), you agree to these Terms of Use. If you do not agree, do not use the Site.",
          "INFINITCORE IT (“we”, “us”) may update these terms. Continued use after changes means you accept the revised terms.",
        ],
      },
      {
        heading: "2. Services described on the Site",
        paragraphs: [
          "The Site describes staffing, consulting, training and related offerings. Information on the Site is for general information and does not, by itself, form a binding service contract. Engagement terms are set in a separate agreement or enrollment documents.",
        ],
      },
      {
        heading: "3. Acceptable use",
        paragraphs: ["You agree not to:"],
        bullets: [
          "Misuse forms, scrape the Site abusively, or attempt unauthorized access",
          "Submit false or misleading information through contact or enrollment channels",
          "Use the Site in violation of applicable law",
          "Copy or reuse Site content for commercial purposes without permission",
        ],
      },
      {
        heading: "4. Intellectual property",
        paragraphs: [
          "Content on the Site, including text, branding, layout and graphics, is owned by INFINITCORE IT or its licensors. The logo and brand marks may not be used without written permission.",
        ],
      },
      {
        heading: "5. No professional guarantees",
        paragraphs: [
          "Nothing on the Site guarantees employment or project results. Placement and delivery depend on many factors outside our sole control. See also our Disclaimer.",
        ],
      },
      {
        heading: "6. Third-party links",
        paragraphs: [
          "The Site may link to third-party sites. We are not responsible for their content or practices.",
        ],
      },
      {
        heading: "7. Limitation of liability",
        paragraphs: [
          "To the fullest extent permitted by law, INFINITCORE IT is not liable for indirect, incidental, or consequential damages arising from use of the Site. Liability for direct damages related to Site use is limited to the greatest extent allowed by applicable law.",
        ],
      },
      {
        heading: "8. Governing law",
        paragraphs: [
          "These terms are governed by the laws of the United States and the state in which INFINITCORE IT maintains its primary US business registration, without regard to conflict-of-law rules. Venue for disputes will be the competent courts in that jurisdiction, unless a separate agreement says otherwise.",
          contactNote,
        ],
      },
    ],
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    summary:
      "How we collect, use and protect personal information submitted through this Site.",
    updated: "August 4, 2026",
    sections: [
      {
        heading: "Information we collect",
        paragraphs: [
          "We collect information you submit through forms (such as name, email, phone, audience type and message), and technical data such as browser type, approximate location derived from IP, and pages visited when analytics are enabled.",
        ],
      },
      {
        heading: "How we use information",
        paragraphs: ["We use personal information to:"],
        bullets: [
          "Respond to enquiries and schedule consultations",
          "Provide staffing, training or consulting services you request",
          "Improve the Site and our services",
          "Comply with legal obligations",
        ],
      },
      {
        heading: "Sharing",
        paragraphs: [
          "We do not sell your personal information. We may share it with processors who help us operate email, hosting or CRM tools, under obligations to protect it, or when required by law.",
        ],
      },
      {
        heading: "Retention & security",
        paragraphs: [
          "We retain enquiry and client records for as long as needed for the purposes above or as required by law. We apply reasonable administrative and technical safeguards; no method of transmission is perfectly secure.",
        ],
      },
      {
        heading: "Your choices",
        paragraphs: [
          "You may request access, correction or deletion of personal information we hold about you, subject to legal exceptions. Contact us using the details on the Contact page.",
          contactNote,
        ],
      },
      {
        heading: "Cookies",
        paragraphs: [
          "We use cookies and similar technologies as described in our Cookie Policy.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          "We may update this Privacy Policy and will revise the “Last updated” date when we do.",
        ],
      },
    ],
  },
  {
    slug: "cookie-policy",
    title: "Cookie Policy",
    summary:
      "How INFINITCORE IT uses cookies and similar technologies on this Site.",
    updated: "August 4, 2026",
    sections: [
      {
        heading: "What cookies are",
        paragraphs: [
          "Cookies are small text files stored on your device. They help the Site function, remember preferences (such as theme), and understand aggregate traffic when analytics are enabled.",
        ],
      },
      {
        heading: "Types we may use",
        paragraphs: [],
        bullets: [
          "Essential, required for security, load balancing or basic Site function",
          "Preferences, for example remembering light/dark theme",
          "Analytics, aggregate usage to improve content and performance (when enabled)",
        ],
      },
      {
        heading: "Managing cookies",
        paragraphs: [
          "You can control cookies through your browser settings. Blocking essential cookies may affect Site functionality. Preference cookies (such as theme) can usually be cleared by resetting site data.",
          contactNote,
        ],
      },
    ],
  },
  {
    slug: "return-policy",
    title: "Return & refund policy",
    summary:
      "How refunds work for training enrollments and placement-program fees, not for physical goods.",
    updated: "August 4, 2026",
    sections: [
      {
        heading: "Scope",
        paragraphs: [
          "INFINITCORE IT provides services (staffing support, training programs and consulting), not physical products. This policy covers fees paid for those services.",
        ],
      },
      {
        heading: "Training programs",
        paragraphs: [
          "Refund eligibility for a specific course is stated in the enrollment agreement for that cohort. In general, refunds are limited once live instruction has begun, except where required by law or where we cancel a cohort.",
        ],
      },
      {
        heading: "Placement program",
        paragraphs: [
          "The placement program uses a transparent installment structure described before enrollment. Refund terms, including any cooling-off period, are set in the enrollment documents you sign, not solely on this page.",
        ],
      },
      {
        heading: "Consulting & staffing",
        paragraphs: [
          "Project and staffing fees are governed by the statement of work or staffing agreement. Unused prepaid amounts may be refunded or credited as specified in that agreement.",
        ],
      },
      {
        heading: "How to request a review",
        paragraphs: [
          "Email info@infinitcoreit.com with your full name, program or invoice reference, and reason for the request. We respond within a reasonable business timeframe.",
          contactNote,
        ],
      },
    ],
  },
  {
    slug: "disclaimer",
    title: "Disclaimer",
    summary: "Important limits on the information published on this Site.",
    updated: "August 4, 2026",
    sections: [
      {
        heading: "General information",
        paragraphs: [
          "Content on this Site is for general informational purposes. It is not legal, tax or financial advice. Consult a qualified professional for advice specific to your situation.",
        ],
      },
      {
        heading: "No employment or outcome guarantee",
        paragraphs: [
          "INFINITCORE IT does not guarantee job placement, interview volume, salary outcomes, or project success. Any timelines discussed are estimates, not promises.",
        ],
      },
      {
        heading: "Accuracy",
        paragraphs: [
          "We aim to keep information current, but we do not warrant that all content is complete or error-free. Services, curricula and processes may change.",
        ],
      },
      {
        heading: "Third parties",
        paragraphs: [
          "Mentions of tools, platforms or technologies are descriptive. They do not imply partnership or endorsement unless explicitly stated.",
          contactNote,
        ],
      },
    ],
  },
  {
    slug: "copyright-policy",
    title: "Copyright policy",
    summary:
      "Ownership of Site content and how to report infringement concerns.",
    updated: "August 4, 2026",
    sections: [
      {
        heading: "Ownership",
        paragraphs: [
          "Unless otherwise noted, INFINITCORE IT owns or licenses the copyright in text, graphics, logos, page layouts and other materials on the Site. Photography may be licensed from third parties (including stock providers) and remains subject to those licenses.",
        ],
      },
      {
        heading: "Permitted use",
        paragraphs: [
          "You may browse and share links to public pages for personal, non-commercial purposes. You may not copy substantial portions of the Site, scrape content for training datasets, or use our branding without written permission.",
        ],
      },
      {
        heading: "Infringement reports",
        paragraphs: [
          "If you believe content on the Site infringes your copyright, email info@infinitcoreit.com with: a description of the work, the URL of the allegedly infringing material, your contact details, and a statement made in good faith that use is unauthorized.",
          "We will review complete notices and take appropriate action, which may include removing or restricting access to the material.",
          contactNote,
        ],
      },
    ],
  },
];

export function getLegalPage(slug: string): LegalPage | undefined {
  return legalPages.find((p) => p.slug === slug);
}
