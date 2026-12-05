<script setup lang="ts">
  import Choose from '~/components/board/inventory/add-new-item/Choose.vue';
  import Layout from '~/components/board/inventory/add-new-item/Layout.vue';
  import GearNewOrExistingExtraInfo from '~/components/board/inventory/add-new-item/steps/GearNewOrExistingExtraInfo.vue';
  import { type Step, steps } from '~/utils/board/inventory/add-new-item/Step';

  const emit = defineEmits<{
    updateStep: [Step];
  }>();
</script>
<template>
  <Layout
    :progress="steps.GearNewOrExisting.progress"
    :previous="steps.GearNewOrExisting.previous"
    @update-step="emit('updateStep', $event)">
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
      <Choose
        :choices="[
          { label: 'Create new', nextStep: steps.WIP },
          { label: 'Select existing', nextStep: steps.WIP },
        ]"
        @select-step="emit('updateStep', $event)" />
    </div>
  </Layout>
</template>
