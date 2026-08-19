/**
 * Single source of truth for brand + contact details.
 *
 * Canonical brand is "Infinit Core IT" (build prompt v2, decision D-018).
 * "InfiniCore" and the all-caps "INFINITCORE IT" lockup are both retired.
 *
 * TODO(client): every value marked PLACEHOLDER must be replaced before launch.
 */
export const siteConfig = {
  name: 'Infinit Core IT',
  tagline: 'Consulting Beyond Limits',
  shortDescription:
    'Product engineering for companies worldwide, and vetted engineers placed with teams across India.',
  url: 'https://infinitcoreit.com',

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
    linkLabel: '',
    linkHref: '/contact',
  },
} as const;

export type SiteConfig = typeof siteConfig;
