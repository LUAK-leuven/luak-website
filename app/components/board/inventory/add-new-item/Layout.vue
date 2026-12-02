<script setup lang="ts">
  import PreviousButton from '~/components/board/inventory/add-new-item/PreviousButton.vue';
  import Progress from '~/components/board/inventory/add-new-item/Progress.vue';
  import type { Step } from '~/utils/board/inventory/add-new-item/Step';

  const step = defineModel<Step>('step', { required: true });
</script>
<template>
  <FullPageCard title="Add a new item">
    <Progress :progress="step.progress" />

    <div class="pt-6 flex flex-col w-full items-center">
      <slot />

      <PreviousButton v-model:step="step" />
    </div>
  </FullPageCard>
</template>
