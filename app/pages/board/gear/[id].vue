<script setup lang="ts">
  import {
    createGearItemId,
    type GearInventoryDetails,
  } from '#shared/api/rest/gear';
  import Inventory from '~/components/board/gear/Inventory.vue';
  import RentalsForItem from '~/components/board/inventory/details/RentalsForItem.vue';
  import DetailsPage from '~/components/pages/DetailsPage.vue';

  const gearItemId = createGearItemId(useRoute('board-gear-id').params.id);

  const { data, pending, error } = useLazyFetch<GearInventoryDetails>(
    () => `/api/gear/inventory/${gearItemId}`,
    {
      method: 'get',
    },
  );
</script>
<template>
  <DetailsPage
    v-slot="{ data: gearItems }"
    title="Gear Details"
    :sub-title="(data) => data.name"
    :data="data"
    :is-loading="pending"
    :error="error?.message"
    :back-to="{ name: 'board-inventory' }">
    <div class="flex flex-row flex-wrap justify-between gap-3">
      <span data-testId="gearItem-amount">
        Available: {{ gearItems.availableAmount }} /
        {{ gearItems.totalAmount }}
      </span>
      <span>Deposit fee: {{ (gearItems.depositFee / 100).toFixed(2) }} €</span>
    </div>

    <hr class="my-3" />
    <h3 class="mb-2">Inventory</h3>
    <Inventory :inventory="gearItems.inventory" />

    <template v-if="gearItems.rentals.length > 0">
      <hr class="my-3" />
      <RentalsForItem :rentals="gearItems.rentals" />
    </template>
  </DetailsPage>
</template>
