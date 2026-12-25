<script setup lang="ts">
  import type { RentalSummary } from '#shared/api/rest/rental/rental';

  defineProps<{
    rental: RentalSummary;
  }>();
</script>

<template>
  <div class="flex flex-row flex-wrap gap-5 justify-between items-center">
    <div>Name: {{ rental.memberName }}</div>
    <BoardRentalStatusBadge :status="rental.status" />
    <div>
      <BoardRentalReturnDate :date="rental.borrowDate" :ghost="true" />
      <span class="mr-1">→</span>
      <BoardRentalReturnDate
        :date="rental.returnDate"
        :ghost="rental.status === 'returned'" />
    </div>
  </div>
</template>
