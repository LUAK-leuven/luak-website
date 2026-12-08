<script setup lang="ts">
  import Layout from '~/components/board/inventory/add-new-item/Layout.vue';
  import { useRentalItemId } from '~/composables/board/inventory/add-new-item/steps/useRentalItemId';

  const { rentalItemId } = useRentalItemId();
</script>

<script setup lang="ts"></script>
<template>
  <Layout current-step="NewGear">
    <p>Hey there :)</p>
    <p>Rental Item ID: {{ rentalItemId }}</p>
  </Layout>
</template>
