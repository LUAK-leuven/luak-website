<script setup lang="ts">
  import Layout from '~/components/board/inventory/add-new-item/Layout.vue';
  import { type Step, steps } from '~/utils/board/inventory/add-new-item/Step';

  const emit = defineEmits<{
    updateStep: [Step];
  }>();
</script>

<template>
  <Layout
    :progress="steps.WIP.progress"
    :previous="steps.WIP.previous"
    @update-step="emit('updateStep', $event)">
    <p class="my-3 text-lg">🚧 Work in progress... 🚧</p>
  </Layout>
</template>
