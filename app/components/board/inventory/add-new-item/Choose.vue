<script setup lang="ts">
  import Button from '~/components/shared/Button.vue';
  import {
    type Step,
    type StepId,
    steps,
  } from '~/utils/board/inventory/add-new-item/Step';

  defineProps<{
    choices: {
      label: string;
      nextStep: StepId;
    }[];
  }>();

  const step = defineModel<Step>('step', { required: true });
</script>
<template>
  <div class="flex flex-row justify-evenly w-full">
    <Button
      v-for="choice of choices"
      :key="choice.label"
      class="btn btn-neutral"
      @click="step = steps[choice.nextStep]">
      {{ choice.label }}
    </Button>
  </div>
</template>
