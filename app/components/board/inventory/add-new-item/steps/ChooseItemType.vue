<script setup lang="ts">
  import Button from '~/components/shared/Button.vue';
  import { type Step, steps } from '~/utils/board/inventory/add-new-item/Step';

  const step = defineModel<Step>('step', {
    required: true,
  });
</script>
<template>
  <div class="flex flex-col items-start">
    <p class="text-center">What type of item do you want to add?</p>
    <div class="flex flex-row justify-evenly w-full">
      <Button class="btn btn-neutral" @click="step = steps.GearNewOrExisting">
        ⚙️ Gear
      </Button>
      <Button class="btn btn-neutral" @click="step = steps.TopoNewOrExisting">
        📚 Topo
      </Button>
    </div>
  </div>
</template>
