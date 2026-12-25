<script setup lang="ts">
  import PublicRentalDetails from '~/components/board/rental/PublicRentalDetails.vue';
  import BackButton from '~/components/shared/BackButton.vue';
  import Button from '~/components/shared/Button.vue';
  import { useRentalService } from '~/composables/services/useRentalService';
  import { useUserService } from '~/composables/services/useUserService';

  const user = await useUserService().getUserInfo();

  const { rentals, status } = await useRentalService().getRentalsForUser(
    user.value.id,
  );

  const activeRentals = computed(() =>
    rentals.value
      ?.filter((rental) => rental.status !== 'returned')
      .toSorted((a, b) => {
        if (a.dateReturn === b.dateReturn) return 0;
        if (a.dateReturn < b.dateReturn) return -1;
        return 1;
      }),
  );
  const returnedRentals = computed(() =>
    rentals.value
      ?.filter((it) => it.status === 'returned')
      .toSorted((a, b) => {
        if (a.dateReturn === b.dateReturn) return 0;
        if (a.dateReturn < b.dateReturn) return 1;
        return -1;
      }),
  );

  const showReturned = ref(false);

  function onShowReturned() {
    showReturned.value = true;
  }
</script>
<template>
  <FullPageCard title="My Rentals">
    <BackButton
      class="absolute top-10 left-10"
      :to="{ name: 'profile-overview' }" />

    <h2 class="text-center">Overview of {{ user.firstName }}'s rentals</h2>

    <hr />

    <div class="h-4"></div>
    <div v-if="status === 'pending'" class="flex justify-center">
      <span class="loading loading-spinner loading-lg" />
    </div>
    <div v-else-if="activeRentals === undefined">ERROR!</div>
    <div v-else class="flex flex-col gap-2">
      <div v-if="activeRentals.length === 0">
        <span>You have currently no active rentals</span>
      </div>
      <PublicRentalDetails
        v-for="rental of activeRentals"
        :key="rental.id"
        :rental="rental" />

      <div class="flex flex-row justify-center">
        <Button
          v-if="!showReturned"
          class="btn btn-primary btn-outline"
          @click="onShowReturned()">
          ↧ show past rentals ↧
        </Button>
        <Button
          v-else
          class="btn btn-primary btn-outline"
          @click="showReturned = false">
          ↥ hide past rentals ↥
        </Button>
      </div>
      <template v-if="showReturned">
        <div v-if="returnedRentals === undefined">
          <span>Error</span>
        </div>
        <template v-else>
          <div v-if="returnedRentals.length === 0">
            <span>You have no past rentals</span>
          </div>
          <template v-for="rental of returnedRentals" :key="rental.id">
            <PublicRentalDetails :rental="rental" />
          </template>
        </template>
      </template>
    </div>
  </FullPageCard>
</template>
