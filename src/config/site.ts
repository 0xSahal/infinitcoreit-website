/**
 * Single source of truth for brand + contact details.
 *
 * TODO(client): every value marked PLACEHOLDER below must be replaced with real
 * InfinitCore IT details before launch. Nothing here is copied from any other company.
 */
export const siteConfig = {
  name: 'INFINITCORE IT',
  nameParts: { primary: 'INFINIT', accent: 'CORE IT' },
  tagline: 'Consulting Beyond Limits.',
  shortDescription:
    'IT staffing, consulting and training. We place international talent in US and Canadian tech roles, and build the teams and software that growing companies need.',
  url: 'https://infinitcoreit.com', // TODO(client): confirm production domain

  contact: {
    email: 'info@infinitcoreit.com', // PLACEHOLDER
    emailLabel: 'General enquiries',
    phone: '+1 000-000-0000', // PLACEHOLDER
    phoneLabel: 'Toll free',
    address: {
      line1: 'Address line 1', // PLACEHOLDER
      line2: 'City, State ZIP, USA', // PLACEHOLDER
      mapUrl: '', // PLACEHOLDER — Google Maps share link
    },
  },

  socials: [
    { label: 'LinkedIn', href: '#', icon: 'linkedin' }, // PLACEHOLDER
    { label: 'X', href: '#', icon: 'x' }, // PLACEHOLDER
    { label: 'Facebook', href: '#', icon: 'facebook' }, // PLACEHOLDER
    { label: 'Instagram', href: '#', icon: 'instagram' }, // PLACEHOLDER
  ],

  /**
   * Slim bar above the header. Set `text` to an empty string to remove the bar
   * entirely — no other change needed.
   */
  announcement: {
    text: 'Now accepting candidates for the Spring placement cohort.',
    linkLabel: 'Check eligibility',
    linkHref: '/contact',
  },
} as const;

export type SiteConfig = typeof siteConfig;
