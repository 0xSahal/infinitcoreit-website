export type Testimonial = {
  id: string;
  /** PLACEHOLDER quotes. Replace with real, client-approved text before launch. */
  quote: string;
  author: string;
  role: string;
  /** Two-letter fallback shown in the avatar chip. */
  initials: string;
  isPlaceholder: boolean;
};

/**
 * TODO(client): every entry below is a clearly-marked placeholder.
 *
 * Do not ship these. Replace each `quote`, `author` and `role` with a real,
 * approved testimonial and set `isPlaceholder: false` — the UI drops the
 * "Sample" badge automatically once that flag flips.
 */
export const testimonials: Testimonial[] = [
  {
    id: 't-1',
    quote:
      'Placeholder testimonial. Replace with a real candidate quote describing the placement experience, how long it took, and the role they landed.',
    author: 'Candidate name',
    role: 'Role, Company',
    initials: 'CN',
    isPlaceholder: true,
  },
  {
    id: 't-2',
    quote:
      'Placeholder testimonial. Replace with a real client quote about the staffing engagement, the roles filled, and time to hire.',
    author: 'Client name',
    role: 'Title, Company',
    initials: 'CL',
    isPlaceholder: true,
  },
  {
    id: 't-3',
    quote:
      'Placeholder testimonial. Replace with a real training graduate quote about the program, the curriculum, and what changed after it.',
    author: 'Graduate name',
    role: 'Program, Cohort',
    initials: 'GN',
    isPlaceholder: true,
  },
];
