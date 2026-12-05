<script setup lang="ts">
  import Choose from '~/components/board/inventory/add-new-item/Choose.vue';
  import Layout from '~/components/board/inventory/add-new-item/Layout.vue';
  import { type Step, steps } from '~/utils/board/inventory/add-new-item/Step';

  const emit = defineEmits<{
    updateStep: [Step];
  }>();
</script>
<template>
  <Layout
    :progress="steps.ChooseItemType.progress"
    :previous="steps.ChooseItemType.previous"
    @update-step="emit('updateStep', $event)">
    <div class="flex flex-col items-start">
      <p class="text-center">What type of item do you want to add?</p>
      <Choose
        :choices="[
          { label: '⚙️ Gear', nextStep: steps.GearNewOrExisting },
          { label: '📚 Topo', nextStep: steps.TopoNewOrExisting },
        ]"
        @select-step="emit('updateStep', $event)" />
    </div>
  </Layout>
</template>
