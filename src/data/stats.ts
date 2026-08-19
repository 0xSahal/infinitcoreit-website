export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

/**
 * v2 §03 proof strip. Three figures, confirmed by the client as real.
 *
 * "Students trained" was dropped from the v1 set: the training-to-placement
 * funnel is gone, and Corporate Upskilling now sells to companies, so a
 * student count no longer describes anything the site offers.
 *
 * v2 is explicit that fabricated figures are worse than a missing section. If
 * any of these stop being defensible, cut the item rather than round it.
 */
export const stats: Stat[] = [
  { value: 200, suffix: '+', label: 'Engineers placed' },
  { value: 500, suffix: '+', label: 'Projects delivered' },
  { value: 3, suffix: '+', label: 'Years running' },
];
