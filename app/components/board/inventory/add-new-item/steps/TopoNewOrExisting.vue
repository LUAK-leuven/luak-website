<script setup lang="ts">
  import Choose from '~/components/board/inventory/add-new-item/Choose.vue';
  import Layout from '~/components/board/inventory/add-new-item/Layout.vue';
</script>
<template>
  <Layout current-step="TopoNewOrExisting">
    <p class="text-center" data-testId="topo-new-or-existing-description">
      A new topo or a copy of an existing one?
    </p>

    <Choose
      :choices="[
        { label: 'Existing copy', nextStep: 'WIP' },
        { label: 'New topo', nextStep: 'NewTopo' },
      ]" />
  </Layout>
</template>
