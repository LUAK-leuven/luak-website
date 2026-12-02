<script setup lang="ts">
  import Choose from '~/components/board/inventory/add-new-item/Choose.vue';
  import type { Step } from '~/utils/board/inventory/add-new-item/Step';

  const step = defineModel<Step>('step', {
    required: true,
  });
</script>
<template>
  <div class="flex flex-col items-start">
    <p class="text-center">What type of item do you want to add?</p>
    <Choose
      v-model:step="step"
      :choices="[
        { label: '⚙️ Gear', nextStep: 'GearNewOrExisting' },
        { label: '📚 Topo', nextStep: 'TopoNewOrExisting' },
      ]" />
  </div>
</template>
