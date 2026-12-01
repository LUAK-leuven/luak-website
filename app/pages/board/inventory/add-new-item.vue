<script setup lang="ts">
  import Progress from '~/components/board/inventory/add-new-item/Progress.vue';
  import Step1 from '~/components/board/inventory/add-new-item/Step1.vue';
  import Step2 from '~/components/board/inventory/add-new-item/Step2.vue';
  import Step3 from '~/components/board/inventory/add-new-item/Step3.vue';
  import Step4 from '~/components/board/inventory/add-new-item/Step4.vue';
  import Button from '~/components/shared/Button.vue';
  import { useSteps } from '~/composables/board/inventory/add-new-item/useSteps';

  const { step, next, previous } = useSteps();
</script>
<template>
  <FullPageCard title="Add a new item">
    <template #card-header> </template>

    <Progress :step="step" />

    <Step1 v-if="step === 1" />
    <Step2 v-if="step === 2" />
    <Step3 v-if="step === 3" />
    <Step4 v-if="step === 4" />

    <div class="flex flex-row justify-between w-full">
      <Button class="btn btn-primary" @click="previous">Previous</Button>
      <Button class="btn btn-primary" @click="next">Next</Button>
    </div>
  </FullPageCard>
</template>
