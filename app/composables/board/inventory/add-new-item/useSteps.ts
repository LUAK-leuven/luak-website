import {
  type StepId,
  stepIdSchema,
} from '~/utils/board/inventory/add-new-item/Step';

export const useSteps = () => {
  const stepId = useUrlState<StepId>('step', (value) => {
    if (value === undefined) return 'ChooseItemType';
    const result = stepIdSchema.safeParse(value);
    if (result.success) return result.data;
    console.warn('Invalid stepId: ', value);
    return 'InvalidStepId';
  });

  return {
    stepId,
  };
};
