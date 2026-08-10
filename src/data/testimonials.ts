export type Testimonial = {
  id: string;
  /** PLACEHOLDER quotes. Replace with real, client-approved text before launch. */
  quote: string;
  author: string;
  role: string;
  /** Two-letter initials shown in the chip (no photo avatars). */
  initials: string;
  isPlaceholder: boolean;
};

/**
 * TODO(client): every entry below is a clearly-marked sample.
 *
 * Replace each quote with a real, approved testimonial and set
 * `isPlaceholder: false`. The Sample badge drops automatically when that flag flips.
 */
export const testimonials: Testimonial[] = [
  {
    id: 't-1',
    quote:
      'I had been applying for months and getting silence. What changed was not some magic resume trick. They sat with me, rewrote the story so it actually matched the roles, and then kept going until someone called back. I landed a full-time offer about three months in. Still feels a bit unreal.',
    author: 'Priya Nair',
    role: 'Software engineer, placed in India',
    initials: 'PN',
    isPlaceholder: true,
  },
  {
    id: 't-2',
    quote:
      'We needed two mid-level engineers and did not have time to wade through a hundred half-fit profiles. They sent a short list that was already screened. We hired both within a few weeks. Straightforward, no theatre.',
    author: 'Marcus Hale',
    role: 'Engineering manager, product company',
    initials: 'MH',
    isPlaceholder: true,
  },
  {
    id: 't-3',
    quote:
      'The Java cohort was hard in a good way. Live sessions, real projects, and someone who would tell you when your answer was weak before an interviewer did. I finished more confident than when I started, which is kind of the whole point.',
    author: 'Diego Morales',
    role: 'Java Full Stack graduate',
    initials: 'DM',
    isPlaceholder: true,
  },
];
