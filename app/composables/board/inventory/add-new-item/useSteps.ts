import {
  MAX_STEP,
  MIN_STEP,
  type Step,
} from '~/utils/board/inventory/add-new-item/Step';

export const useSteps = (args: { initialValue?: Step } = {}) => {
  const step = ref<Step>(args.initialValue ?? 1);

  return {
    step: readonly(step),
    next: () => {
      if (step.value < MAX_STEP) step.value++;
    },
    previous: () => {
      if (step.value > MIN_STEP) step.value--;
    },
  };
};
