import type { infer as ZodInfer } from 'zod';
import { enum as zodEnum } from 'zod';

const stepIds = [
  'ChooseItemType',
  'TopoNewOrExisting',
  'GearNewOrExisting',
  'NewTopo',
  'SelectExistingRentalItem',
  'NewGear',
  'NewRentalItem',
  'WIP',
  'InvalidStepId',
] as const;
export const stepIdSchema = zodEnum(stepIds);
export type StepId = ZodInfer<typeof stepIdSchema>;

export type Progress = 1 | 2 | 3 | 4;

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

  SelectExistingRentalItem: {
    id: 'SelectExistingRentalItem',
    progress: 3,
    previous: 'GearNewOrExisting',
  },

  NewGear: {
    id: 'NewGear',
    progress: 4,
    previous: 'SelectExistingRentalItem',
  },

  NewRentalItem: {
    id: 'NewRentalItem',
    progress: 3,
    previous: 'GearNewOrExisting',
  },

  WIP: {
    id: 'WIP',
    progress: 4,
    previous: 'ChooseItemType',
  },

  InvalidStepId: {
    id: 'InvalidStepId',
    progress: 1,
    previous: 'ChooseItemType',
  },
} as const satisfies Record<StepId, BaseStep>;

export type Step = (typeof steps)[StepId];
