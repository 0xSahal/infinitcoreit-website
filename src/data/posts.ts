export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: string;
  date: string;
  isPlaceholder: boolean;
};

/**
 * TODO(client): placeholder posts. The /blog route lands in a later phase —
 * these exist so the Insights section has real structure to render.
 */
export const posts: Post[] = [
  {
    slug: 'choosing-a-recruitment-partner',
    title: 'How to tell a real recruitment partner from a resume mill',
    excerpt:
      'Most agencies optimize for application volume because it is easy to measure. Here is what to ask before you sign with one.',
    category: 'Hiring',
    readingTime: '6 min read',
    date: '2026-07-14',
    isPlaceholder: true,
  },
  {
    slug: 'ats-resume-fundamentals',
    title: 'What Applicant Tracking Systems actually do to your resume',
    excerpt:
      'Parsing, keyword scoring and the formatting choices that quietly drop you out of the pile before a human ever opens the file.',
    category: 'Careers',
    readingTime: '8 min read',
    date: '2026-07-02',
    isPlaceholder: true,
  },
  {
    slug: 'cloud-cost-basics',
    title: 'Cloud costs creep for boring reasons. Here are the four biggest',
    excerpt:
      'Idle environments, oversized instances, forgotten snapshots and cross-region traffic. None of it is exotic, all of it is expensive.',
    category: 'Engineering',
    readingTime: '5 min read',
    date: '2026-06-21',
    isPlaceholder: true,
  },
];
