<script setup lang="ts">
  import Button from '~/components/shared/Button.vue';
  import type { Step } from '~/utils/board/inventory/add-new-item/Step';

  defineProps<{
    choices: {
      label: string;
      nextStep: Step;
    }[];
  }>();

  const emit = defineEmits<{
    selectStep: [Step];
  }>();
</script>
<template>
  <div class="flex flex-row justify-evenly w-full">
    <Button
      v-for="choice of choices"
      :key="choice.label"
      class="btn btn-neutral"
      @click="emit('selectStep', choice.nextStep)">
      {{ choice.label }}
    </Button>
  </div>
</template>
