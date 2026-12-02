export type StepId =
  'ChooseItemType' | 'TopoNewOrExisting' | 'GearNewOrExisting';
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
} as const satisfies Record<StepId, Step>;
