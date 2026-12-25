<script setup lang="ts">
  import { number as yupNumber, object as yupObject } from 'yup';

  import { createDepositFee } from '#shared/api/rest/rental/DepositFee';
  import { createRentalItemName } from '#shared/api/rest/rentalItem';
  import { DuplicateRentalItemNameException } from '#shared/domain/topo/repository';
  import Layout from '~/components/board/inventory/add-new-item/Layout.vue';
  import NumberField from '~/components/form-input/vee-validate/NumberField.vue';
  import TextField from '~/components/form-input/vee-validate/TextField.vue';
  import Button from '~/components/shared/Button.vue';
  import { useRentalItem } from '~/composables/board/inventory/add-new-item/steps/useRentalItem';
  import { useSteps } from '~/composables/board/inventory/add-new-item/useSteps';
  import { useGearService } from '~/composables/services/useGearService';
  import { useToast } from '~/composables/useToast';
  import { nonEmptyString } from '~/utils/yup';

  const gearService = useGearService();
  const { show: showToast } = useToast();
  const rentalItemState = useRentalItem();
  const { stepId } = useSteps();

  const newRentalItemSchema = yupObject({
    itemName: nonEmptyString('Item Name'),
    depositFee: yupNumber().integer().min(0).required(),
  });

  const { handleSubmit } = useForm({
    validationSchema: toTypedSchema(newRentalItemSchema),
  });

  const onSubmit = handleSubmit(
    async (x) => {
      try {
        const rentalItemId = await gearService.saveRentalItem({
          itemName: createRentalItemName(x.itemName),
          depositFee: createDepositFee(x.depositFee),
        });

        showToast('success', 'Rental item saved successfully');

        rentalItemState.set(rentalItemId);
        stepId.value = 'NewGear';
      } catch (error) {
        console.error('Failed to save rental item', error);
        if (error instanceof DuplicateRentalItemNameException) {
          showToast(
            'error',
            "Rental item with this name already exists. Use 'SELECT EXISTING' flow instead.",
          );
          return;
        }
        showToast('error', 'Failed to save rental item');
      }
    },
    ({ errors }) => {
      console.error('Validation errors:', errors);
    },
  );
</script>

<script setup lang="ts"></script>
<template>
  <Layout current-step="NewRentalItem">
    <form
      id="new-topo-form"
      class="w-full"
      data-testId="new-topo-form"
      @submit.prevent="onSubmit">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2">
        <TextField
          label="Name *"
          name="itemName"
          placeholder="Portaledge"
          tooltip="This is the name that will be used for the rentals"
          data-testId="name" />

        <NumberField
          label="Deposit fee *"
          name="depositFee"
          data-testId="deposit-fee" />
      </div>
    </form>

    <template #next>
      <Button class="btn btn-primary" type="submit" form="new-topo-form">
        Submit
      </Button>
    </template>
  </Layout>
</template>
