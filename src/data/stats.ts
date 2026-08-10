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
    label: 'Years in the industry',
    detail: 'Placing and building since day one.',
  },
  {
    value: 500,
    suffix: '+',
    label: 'Projects completed',
    detail: 'Across staffing, software, QA and cloud.',
  },
  {
    value: 200,
    suffix: '+',
    label: 'Placements achieved',
    detail: 'Candidates placed into full-time India tech roles.',
  },
  {
    value: 400,
    suffix: '+',
    label: 'Students trained',
    detail: 'Through our instructor-led online programs.',
  },
];
