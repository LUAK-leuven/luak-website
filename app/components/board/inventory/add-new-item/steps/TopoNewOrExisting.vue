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
    :progress="steps.TopoNewOrExisting.progress"
    :previous="steps.TopoNewOrExisting.previous"
    @update-step="emit('updateStep', $event)">
    <p class="text-center" data-testId="topo-new-or-existing-description">
      A new topo or a copy of an existing one?
    </p>

    <Choose
      :choices="[
        { label: 'Existing copy', nextStep: steps.WIP },
        { label: 'New topo', nextStep: steps.NewTopo },
      ]"
      @select-step="emit('updateStep', $event)" />
  </Layout>
</template>
