export type StepId =
  'ChooseItemType' | 'TopoNewOrExisting' | 'GearNewOrExisting' | 'WIP';
export type Progress = 1 | 2 | 3 | 4;

export type Step = {
  id: StepId;
  progress: Progress;
  previous?: StepId;
};

export const steps = {
  ChooseItemType: {
    id: 'ChooseItemType',
    progress: 1,
  },

  TopoNewOrExisting: {
    id: 'TopoNewOrExisting',
    progress: 2,
    previous: 'ChooseItemType',
  },

  GearNewOrExisting: {
    id: 'GearNewOrExisting',
    progress: 2,
    previous: 'ChooseItemType',
  },

  WIP: {
    id: 'WIP',
    progress: 4,
    previous: 'ChooseItemType',
  },
} as const satisfies Record<StepId, Step>;
