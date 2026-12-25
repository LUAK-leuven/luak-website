<script setup lang="ts">
  import { RentalStatus } from '#shared/api/rest/rental/RentalStatus';

  defineProps<{ status: RentalStatus }>();
</script>

<template>
  <span v-if="status === RentalStatus.notReturned" class="badge bg-red-200">
    Not returned
  </span>
  <span
    v-else-if="status === RentalStatus.partiallyReturned"
    class="badge bg-yellow-200">
    Partially returned
  </span>
  <span v-else-if="status === RentalStatus.returned" class="badge bg-green-200">
    Returned
  </span>
  <span v-else-if="status === RentalStatus.reserved" class="badge bg-blue-200">
    Reserved
  </span>
  <span v-else class="badge badge-error"> Unknown Status: {{ status }} </span>
</template>
