<script setup lang="ts">
  import Button from '~/components/shared/Button.vue';
  import { type Step, steps } from '~/utils/board/inventory/add-new-item/Step';

  const step = defineModel<Step>('step', { required: true });

  const previous = () => {
    if (step.value.previous !== undefined) {
      step.value = steps[step.value.previous];
    }
  };
</script>

<template>
  <div v-if="step.previous" class="flex flex-row justify-between w-full">
    <Button class="btn" @click="previous">Previous</Button>
  </div>
</template>
