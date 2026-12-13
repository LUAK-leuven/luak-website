<script setup lang="ts">
  import ProgressComponent from '~/components/board/inventory/add-new-item/Progress.vue';
  import Button from '~/components/shared/Button.vue';
  import { useSteps } from '~/composables/board/inventory/add-new-item/useSteps';
  import {
    type StepId,
    steps,
  } from '~/utils/board/inventory/add-new-item/Step';

  const props = defineProps<{
    currentStep: StepId;
  }>();

  const { stepId } = useSteps();

  const previous = computed(() => steps[props.currentStep].previous);
  const progress = computed(() => steps[props.currentStep].progress);
</script>
<template>
  <FullPageCard title="Add a new item" :data-testId="currentStep">
    <ProgressComponent :progress="progress" />

    <div
      class="mt-6 flex flex-col w-full items-center"
      :class="{ 'mb-6': previous !== undefined }">
      <slot />
    </div>

    <div v-if="previous" class="flex flex-row justify-between w-full">
      <Button class="btn" @click="stepId = previous"> Previous </Button>
      <slot name="next" />
    </div>
  </FullPageCard>
</template>
