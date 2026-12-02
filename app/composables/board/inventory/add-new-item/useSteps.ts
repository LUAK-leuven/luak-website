import type { Step } from '~/utils/board/inventory/add-new-item/Step';

export const useSteps = (args: { initialValue: Step }) => {
  const step = ref<Step>(args.initialValue);

  return {
    step,
  };
};
