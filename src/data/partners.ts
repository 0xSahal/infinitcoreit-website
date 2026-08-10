/**
 * Client-confirmed partners. Logos live in /public/images/partners.
 * Only add marks here with permission to use them.
 */
export type Partner = {
  name: string;
  slug: string;
  /** Relative path under /public */
  logoSrc: string;
};

export const partners: Partner[] = [
  { name: 'Google', slug: 'google', logoSrc: '/images/partners/google.svg' },
  { name: 'Visa', slug: 'visa', logoSrc: '/images/partners/visa.svg' },
  { name: 'Tesla', slug: 'tesla', logoSrc: '/images/partners/tesla.svg' },
  { name: 'Intel', slug: 'intel', logoSrc: '/images/partners/intel.svg' },
  { name: 'Apple', slug: 'apple', logoSrc: '/images/partners/apple.svg' },
];
