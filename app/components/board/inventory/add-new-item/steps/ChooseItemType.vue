<script setup lang="ts">
  import Choose from '~/components/board/inventory/add-new-item/Choose.vue';
  import Layout from '~/components/board/inventory/add-new-item/Layout.vue';
</script>
<template>
  <Layout current-step="ChooseItemType">
    <div class="flex flex-col items-start">
      <p class="text-center">What type of item do you want to add?</p>
      <Choose
        :choices="[
          { label: '⚙️ Gear', nextStep: 'GearNewOrExisting' },
          { label: '📚 Topo', nextStep: 'TopoNewOrExisting' },
        ]" />
    </div>
  </Layout>
</template>
