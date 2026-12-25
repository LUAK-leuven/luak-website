<script setup lang="ts">
  import { refDebounced } from '@vueuse/core';

  import Text from '~/components/form-input/Text.vue';
  import Title from '~/components/pages/Title.vue';
  import BackButton from '~/components/shared/BackButton.vue';
  import { useRentalService } from '~/composables/services/useRentalService';

  const { rentals: data, status } = await useRentalService().getAllRentals();

  const rentals = computed(() => {
    if (data.value === undefined) return undefined;

    return data.value.toSorted((a, b) => {
      if (a.status !== 'returned' && b.status !== 'returned') {
        if (a.returnDate === b.returnDate) return 0;
        if (a.returnDate < b.returnDate) return -1;
        return 1;
      }
      if (b.status === 'returned' && a.status === 'returned') {
        if (a.returnDate === b.returnDate) return 0;
        if (a.returnDate < b.returnDate) return 1;
        return -1;
      }
      if (b.status === 'returned') return -1;
      return 1;
    });
  });

  const searchInput = ref<string>();
  const searchTerm = refDebounced(searchInput, 200);
  const showReturned = ref<boolean>(false);

  const filteredRentals = computed(() => {
    const selectedRentals =
      (showReturned.value
        ? rentals.value?.filter((rental) => rental.status === 'returned')
        : rentals.value?.filter((rental) => rental.status !== 'returned')) ??
      [];
    const term = searchTerm.value;
    if (term === undefined) return selectedRentals;

    if (term.includes(':')) {
      const [key, value] = term.split(':', 2);
      switch (key) {
        case 'm':
          return selectedRentals.filter((rental) =>
            search(rental.memberName, value),
          );
      }

      return selectedRentals.filter((rental) =>
        search(rental.memberName, value),
      );
    }
    return selectedRentals.filter((rental) => search(rental.memberName, term));
  });
</script>

<template>
  <div class="flex flex-col items-center">
    <Title title="Rental Overview" />
    <div class="flex flex-col items-center md:w-9/12 sm:w-11/12 w-[95%]">
      <div
        class="flex flex-row w-full sm:w-3/4 md:w-4/5 lg:w-2/3 items-center gap-3 mb-6">
        <BackButton :to="{ name: 'board' }" />
        <Text
          v-model="searchInput"
          class="w-full"
          type="text"
          placeholder="Search by name ..."
          round />
        <div class="flex flex-col items-center">
          <label class="italic text-xs w-max" for="showReturned">
            show returned
          </label>
          <SharedInputBool
            id="showReturned"
            v-model="showReturned"
            class="toggle toggle-lg toggle-primary" />
        </div>
      </div>
      <span
        v-if="status === 'pending'"
        class="loading loading-dots loading-lg"></span>
      <div v-else class="flex flex-col gap-3 w-full">
        <NuxtLink
          v-for="rental in filteredRentals"
          :key="rental.id"
          class="bg-base-100 shadow-md w-full shrink-0 grow-0 rounded-xl px-8 py-6 md:p-5 hover:shadow-lg hover:bg-base-200 active:bg-base-300"
          :to="{ name: 'board-rentals-id', params: { id: rental.id } }"
          :data-testId="`rental-${rental.id}`">
          <BoardRentalSummary :rental="rental" />
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
