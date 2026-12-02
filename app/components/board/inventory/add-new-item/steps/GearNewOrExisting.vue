<script setup lang="ts">
  import GearNewOrExistingExtraInfo from '~/components/board/inventory/add-new-item/steps/GearNewOrExistingExtraInfo.vue';
  import Button from '~/components/shared/Button.vue';
  import type { Step } from '~/utils/board/inventory/add-new-item/Step';

  const step = defineModel<Step>('step', { required: true });
</script>
<template>
  <div class="py-6 flex flex-col w-full items-center">
    <p class="text-center">
      Select an existing
      <em>rental item</em> for which you want to add a new
      <em>inventory item</em> OR create a new one.
    </p>
    <div
      class="collapse collapse-arrow border border-base-300 bg-base-200 mb-5">
      <input type="checkbox" />
      <div class="collapse-title">
        <div class="flex flex-row items-center gap-2">
          <span class="material-symbols-outlined"> info </span>
          <p class="m-0">Help! What is a <em>'rental item'</em>?</p>
        </div>
      </div>
      <div class="collapse-content">
        <GearNewOrExistingExtraInfo />
      </div>
    </div>
    <div class="flex flex-row justify-evenly flex-wrap gap-2 w-full">
      <Button class="btn btn-neutral"> Select existing </Button>
      <Button class="btn btn-neutral"> Create new </Button>
    </div>
  </div>
</template>
