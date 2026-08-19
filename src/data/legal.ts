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
      "The rules for using the Infinit Core IT website and related online services.",
    updated: "August 4, 2026",
    sections: [
      {
        heading: "1. Agreement",
        paragraphs: [
          "By accessing infinitcoreit.com (the “Site”), you agree to these Terms of Use. If you do not agree, do not use the Site.",
          "Infinit Core IT (“we”, “us”) may update these terms. Continued use after changes means you accept the revised terms.",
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
          "Content on the Site, including text, branding, layout and graphics, is owned by Infinit Core IT or its licensors. The logo and brand marks may not be used without written permission.",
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
          "To the fullest extent permitted by law, Infinit Core IT is not liable for indirect, incidental, or consequential damages arising from use of the Site. Liability for direct damages related to Site use is limited to the greatest extent allowed by applicable law.",
        ],
      },
      {
        heading: "8. Governing law",
        paragraphs: [
          "These terms are governed by the laws of the United States and the state in which Infinit Core IT maintains its primary US business registration, without regard to conflict-of-law rules. Venue for disputes will be the competent courts in that jurisdiction, unless a separate agreement says otherwise.",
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
];

export function getLegalPage(slug: string): LegalPage | undefined {
  return legalPages.find((p) => p.slug === slug);
}
