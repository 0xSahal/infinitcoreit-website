/**
 * Single source of truth for brand + contact details.
 *
 * TODO(client): every value marked PLACEHOLDER below must be replaced with real
 * InfinitCore IT details before launch. Nothing here is copied from any other company.
 */
export const siteConfig = {
  name: 'INFINITCORE IT',
  tagline: 'Consulting Beyond Limits.',
  shortDescription:
    'Two halves of one business. We build and ship software for companies in the US, Canada, the UK and the Gulf, and place screened engineers with teams across India.',
  url: 'https://infinitcoreit.com', // TODO(client): confirm production domain

  contact: {
    email: 'info@infinitcoreit.com', // PLACEHOLDER
    emailLabel: 'General enquiries',
    phone: '+91 98985 32007',
    phoneLabel: 'Mobile',
    address: {
      line1: 'India',
      line2: '',
      mapUrl: '', // PLACEHOLDER, Google Maps share link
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
   * entirely, no other change needed.
   */
  announcement: {
    text: '',
    linkLabel: 'Check eligibility',
    linkHref: '/contact',
  },
} as const;

export type SiteConfig = typeof siteConfig;
