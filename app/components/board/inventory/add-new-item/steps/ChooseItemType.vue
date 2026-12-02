<script setup lang="ts">
  import Choose from '~/components/board/inventory/add-new-item/Choose.vue';
  import { type Step, steps } from '~/utils/board/inventory/add-new-item/Step';

  const emit = defineEmits<{
    updateStep: [Step];
  }>();
</script>
<template>
  <div class="flex flex-col items-start">
    <p class="text-center">What type of item do you want to add?</p>
    <Choose
      :choices="[
        { label: '⚙️ Gear', nextStep: steps.GearNewOrExisting },
        { label: '📚 Topo', nextStep: steps.TopoNewOrExisting },
      ]"
      @select-step="emit('updateStep', $event)" />
  </div>
</template>
