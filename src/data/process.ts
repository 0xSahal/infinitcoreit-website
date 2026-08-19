export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  icon: string;
};

/** How a build engagement runs (build prompt v2 §07). Scoped to projects. */
export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Scope',
    description:
      'We work through the problem, the constraints and the budget until both sides can describe the same outcome.',
    icon: 'clipboard-check',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Architecture, interface and delivery plan. You see the shape of the thing before we write production code.',
    icon: 'compass',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Two week cycles with working software at the end of each one. You review progress against the plan, not a status deck.',
    icon: 'code',
  },
  {
    number: '04',
    title: 'Run',
    description:
      'We ship it, monitor it and keep it running. Support terms are agreed before launch, not after the first incident.',
    icon: 'life-buoy',
  },
];
