<script setup lang="ts">
  import Choose from '~/components/board/inventory/add-new-item/Choose.vue';
  import type { Step } from '~/utils/board/inventory/add-new-item/Step';

  const step = defineModel<Step>('step', { required: true });
</script>
<template>
  <p class="text-center">A new topo or a copy of an existing one?</p>

  <Choose
    v-model:step="step"
    :choices="[
      { label: 'Existing copy', nextStep: 'WIP' },
      { label: 'New topo', nextStep: 'NewTopo' },
    ]" />
</template>
