<script setup lang="ts">
  import dayjs from 'dayjs';

  import { toUnsavedRental } from '#shared/types/rental';
  import BackButton from '~/components/shared/BackButton.vue';
  import { useFetchGearAndTopos } from '~/composables/board/rental/useFetchGearAndTopos';
  import { useRentalService } from '~/composables/services/useRentalService';
  import { useUserService } from '~/composables/services/useUserService';
  import { usePaymentModal } from '~/composables/usePaymentModal';
  import { useToast } from '~/composables/useToast';

  const { show: showPopup } = useToast();
  const { save: saveRental } = useRentalService();

  const user = await useUserService().getUserInfo();

  const { allGear, allTopos, pending } = useFetchGearAndTopos();

  const { openPaymentModal } = usePaymentModal();

  const handleSubmit = async (
    state: Omit<UnsavedRental_Deprecated, 'boardMemberId'>,
  ) => {
    const unsavedRental = toUnsavedRental({
      ...state,
      boardMemberId: user.value.id,
    });
    const { error, id } = await saveRental(unsavedRental);

    if (!error && id) {
      await navigateTo({
        name: 'board-rentals-id',
        params: { id },
      });

      if (state.paymentMethod === 'transfer') {
        openPaymentModal();
      }
      showPopup('success', 'Rental saved successfully.');
      return { error: undefined };
    } else {
      showPopup('error', error ?? 'An unknown error occurred.');
      return { error };
    }
  };
</script>

<template>
  <FullPageCard title="Rental form 🧗">
    <BackButton :to="{ name: 'board' }" />

    <div v-if="pending" class="flex justify-center">
      <span class="loading loading-spinner loading-lg" />
    </div>

    <div v-else-if="!allGear || !allTopos">ERROR!</div>

    <BoardRentalForm
      v-else
      :board-member-name="user.fullName"
      :all-gear="allGear"
      :all-topos="allTopos"
      :handle-submit="handleSubmit"
      :initial-values="{
        dateBorrow: dayjs().format('YYYY-MM-DD').toString(),
        dateReturn: dayjs().add(3, 'w').format('YYYY-MM-DD').toString(),
      }" />
  </FullPageCard>
</template>
