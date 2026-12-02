export type StepId =
  | 'ChooseItemType'
  | 'TopoNewOrExisting'
  | 'GearNewOrExisting'
  | 'NewTopo'
  | 'WIP';
export type Progress = 1 | 2 | 3 | 4 | 5;

type BaseStep = {
  id: StepId;
  progress: Progress;
  previous: StepId | undefined;
};

export const steps = {
  ChooseItemType: {
    id: 'ChooseItemType',
    progress: 1,
    previous: undefined,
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

  NewTopo: {
    id: 'NewTopo',
    progress: 4,
    previous: 'TopoNewOrExisting',
  },

  WIP: {
    id: 'WIP',
    progress: 5,
    previous: 'ChooseItemType',
  },
} as const satisfies Record<StepId, BaseStep>;

export type Step = (typeof steps)[StepId];
