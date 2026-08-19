export type Stat = {
  value: number;
  suffix: string;
  label: string;
  detail: string;
};

/**
 * Client-confirmed figures. Single source of truth, edit here and every
 * surface updates.
 */
export const stats: Stat[] = [
  {
    value: 3,
    suffix: '+',
    label: 'Years running',
    detail: 'Building and staffing since day one.',
  },
  {
    value: 500,
    suffix: '+',
    label: 'Projects delivered',
    detail: 'Across software, web, QA and cloud.',
  },
  {
    value: 200,
    suffix: '+',
    label: 'Engineers placed',
    detail: 'Placed with client teams and contributing.',
  },
  {
    value: 400,
    suffix: '+',
    label: 'Professionals trained',
    detail: 'Through our instructor-led programs.',
  },
];
