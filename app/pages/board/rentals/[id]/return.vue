<script setup lang="ts">
  import { createRentalId } from '#shared/api/rest/rental/rental';
  import DetailsPage from '~/components/pages/DetailsPage.vue';
  import { useRentalService } from '~/composables/services/useRentalService';

  const { update, get } = useRentalService();

  const rentalId = createRentalId(
    useRoute('board-rentals-id-return').params.id,
  );
  const { rental: data, status } = await get(rentalId);

  async function updateRental(rental: RentalUpdate) {
    const { error } = await update(rental.id, rental);
    return !error;
  }
</script>

<template>
  <DetailsPage
    v-slot="{ data: rental }"
    :sub-title="() => 'Rental'"
    :data="data"
    :is-loading="status === 'pending'"
    default-error="Failed to load rentals"
    :back-to="{ name: 'board-rentals-id', params: { id: rentalId } }">
    <BoardRentalReturnPage :rental="rental" :update="updateRental" />
  </DetailsPage>
</template>
