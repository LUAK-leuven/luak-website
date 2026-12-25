<script setup lang="ts">
  import type { RentalItemWithAvailability } from '#shared/api/rest/availability';
  import {
    createDepositFee,
    type DepositFee,
  } from '#shared/api/rest/rental/DepositFee';
  import { createRentalMemberName } from '#shared/api/rest/rental/RentalMemberName';
  import type { RentalItemId } from '#shared/api/rest/rentalItem';
  import type { UserId } from '#shared/api/rest/user.ts';
  import DepositFeeField from '~/components/board/rental/form/DepositFeeField.vue';
  import Text from '~/components/form-input/Text.vue';
  import TextArea from '~/components/form-input/TextArea.vue';
  import { useRentalForm } from '~/composables/board/rental/useRentalForm';
  import { useGearService } from '~/composables/services/useGearService';
  import { useToast } from '~/composables/useToast';

  const props = defineProps<{
    boardMemberName: string;
    allGear: RentalItemWithAvailability[];
    allTopos: RentalItemWithAvailability[];
    initialValues: Partial2<{
      memberId: UserId | 'non-user';
      contactInfo: {
        fullName: string;
        email: string | undefined;
        phone: string | undefined;
      };
      dateBorrow: string;
      dateReturn: string;
      gear: Record<RentalItemId, number>;
      topos: Record<RentalItemId, number>;
      depositFee: DepositFee;
      paymentMethod: PaymentMethod;
      comments: string;
    }>;
    handleSubmit: (
      rentalState: Omit<UnsavedRental, 'boardMemberId'>,
    ) => Promise<{ error: string | undefined }>;
  }>();

  const { show: showPopup } = useToast();

  // TODO: handle lazy loading and errors.
  const { data } = await useGearService().getCompositeGearItems();
  const _rentalGearItems = new Set<RentalItemId>(
    props.allGear.map((it) => it.id),
  );
  const compositeGearItems = computed(() =>
    objectFrom(
      data.value
        ?.map((it): [string, { itemId: RentalItemId; amount: number }[]] => [
          it.name,
          it.gearItemIds.map((it) => ({ itemId: it.id, amount: it.amount })),
        ])
        .filter(([_, items]) =>
          _rentalGearItems.isSupersetOf(new Set(items.map((it) => it.itemId))),
        ) ?? [],
    ),
  );

  const {
    handleSubmit,
    meta,
    errors,
    selectedUser,
    userAttr,
    selectedGear,
    selectedTopos,
    dateBorrow,
    dateBorrowAttr,
    dateReturn,
    dateReturnAttr,
    depositFee,
    depositFeeAttr,
    paymentMethod,
    comments,
    validateField,
    updateGear,
    updateTopos,
    contactInfo,
  } = useRentalForm(props.initialValues, props.allGear, props.allTopos);

  const onSubmit = async () =>
    await handleSubmit(
      async (formState) => {
        await props.handleSubmit({
          memberId:
            formState.memberId === 'non-user' ? undefined : formState.memberId,
          dateBorrow: formState.dateBorrow,
          dateReturn: formState.dateReturn,
          gear: formState.gear,
          topos: formState.topos,
          depositFee: createDepositFee(formState.depositFee),
          paymentMethod: formState.paymentMethod ?? 'cash',
          contactInfo: formState.contactInfo
            ? {
                fullName: createRentalMemberName(
                  formState.contactInfo.fullName,
                ),
                email: formState.contactInfo.email,
                phoneNumber: formState.contactInfo.phone,
              }
            : undefined,
          comments: formState.comments,
        });
      },
      (ctx) => {
        showPopup('error', Object.values(ctx.errors)[0] ?? '');
      },
    )();

  const computedGearDeposit = ref<number>();
  const computedTopoDeposit = ref<number>();
  const computedDeposit = computed(() => {
    const total =
      ((computedGearDeposit.value ?? 0) + (computedTopoDeposit.value ?? 0)) /
      100;
    return total > 20 ? total : 20;
  });

  onMounted(async () => {
    await validateField('paymentMethod');
  });
</script>

<template>
  <form @submit.prevent>
    <h2 class="mt-2">General info</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2 mb-3">
      <div class="w-full self-end">
        <BoardRentalFormSelectMember
          v-model:user-id="selectedUser"
          v-model:full-name="contactInfo.fullName.value"
          v-model:email="contactInfo.email.value"
          v-model:phone="contactInfo.phone.value"
          :disable="props.initialValues.memberId !== undefined"
          data-testId="rental.form.memberSelect"
          v-bind="userAttr" />
      </div>

      <Text
        class="w-full"
        label="Board member *"
        :model-value="boardMemberName"
        :disabled="true"
        data-testId="rental.form.boardMember" />

      <Text
        v-model="dateBorrow"
        label="Date borrow *"
        type="date"
        data-testId="rental.form.dateBorrow"
        v-bind="dateBorrowAttr" />
      <Text
        v-model="dateReturn"
        label="Date return *"
        type="date"
        data-testId="rental.form.dateReturn"
        v-bind="dateReturnAttr" />

      <TextArea
        v-model="comments"
        label="Comments"
        data-testId="rental.form.comments" />
    </div>

    <hr />
    <h2>Gear list</h2>
    <BoardRentalFormItemSelection
      :selected-items="selectedGear"
      placeholder="Search gear to add ..."
      :all-items="allGear"
      :composite-items="compositeGearItems"
      @computed-deposit="(value) => (computedGearDeposit = value)"
      @set-item="(id, amount) => updateGear(id, amount)"
      @remove-item="(id) => updateGear(id, undefined)" />
    <div class="h-4"></div>
    <BoardRentalFormItemSelection
      :selected-items="selectedTopos"
      :all-items="allTopos"
      placeholder="Search topos ..."
      @computed-deposit="(value) => (computedTopoDeposit = value)"
      @set-item="(id, amount) => updateTopos(id, amount)"
      @remove-item="(id) => updateTopos(id, undefined)" />

    <hr class="mt-4" />

    <h2>Payment</h2>
    <div class="flex flex-row items-end gap-5">
      <DepositFeeField
        v-model="depositFee"
        :computed-deposit="computedDeposit"
        data-testId="rental.form.depositFee"
        v-bind="depositFeeAttr" />
      <select
        v-model="paymentMethod"
        class="select select-bordered w-min"
        :class="errors.paymentMethod ? 'select-error border-4' : ''"
        :disabled="depositFee === 0"
        data-testId="rental.form.paymentMethod">
        <option disabled selected>Payment method</option>
        <option value="cash">cash</option>
        <option value="transfer">transfer</option>
      </select>
    </div>

    <div class="flex justify-end">
      <SharedLoadingButton
        class="mt-3"
        :text="'Submit'"
        :disabled="!meta.dirty"
        :click-handler="onSubmit"
        data-testId="rental.form.submit" />
    </div>
  </form>
</template>
