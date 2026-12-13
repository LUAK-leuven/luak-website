<script setup lang="ts">
  import Button from '~/components/shared/Button.vue';
  import { useSteps } from '~/composables/board/inventory/add-new-item/useSteps';
  import type { StepId } from '~/utils/board/inventory/add-new-item/Step';

  defineProps<{
    choices: {
      label: string;
      nextStep: StepId;
    }[];
  }>();

  const { stepId } = useSteps();
</script>
<template>
  <div class="flex flex-row justify-evenly w-full">
    <Button
      v-for="choice of choices"
      :key="choice.label"
      class="btn btn-neutral"
      @click="stepId = choice.nextStep">
      {{ choice.label }}
    </Button>
  </div>
</template>
