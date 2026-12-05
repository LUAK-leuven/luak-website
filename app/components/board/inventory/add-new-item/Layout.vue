<script setup lang="ts">
  import ProgressComponent from '~/components/board/inventory/add-new-item/Progress.vue';
  import Button from '~/components/shared/Button.vue';
  import type {
    Progress,
    Step,
    StepId,
  } from '~/utils/board/inventory/add-new-item/Step';
  import { steps } from '~/utils/board/inventory/add-new-item/Step';

  defineProps<{
    progress: Progress;
    previous: StepId | undefined;
  }>();

  const emit = defineEmits<{
    updateStep: [Step];
  }>();
</script>
<template>
  <FullPageCard title="Add a new item">
    <ProgressComponent :progress="progress" />

    <div class="pt-6 flex flex-col w-full items-center">
      <slot />

      <div v-if="previous" class="flex flex-row justify-between w-full">
        <Button class="btn" @click="emit('updateStep', steps[previous])">
          Previous
        </Button>
        <slot name="next" />
      </div>
    </div>
  </FullPageCard>
</template>
