<script setup lang="ts">
  import dayjs from 'dayjs';
  import {
    number as yupNumber,
    object as yupObject,
    string as yupString,
  } from 'yup';

  import Layout from '~/components/board/inventory/add-new-item/Layout.vue';
  import NumberField from '~/components/form-input/vee-validate/NumberField.vue';
  import TextField from '~/components/form-input/vee-validate/TextField.vue';
  import YearMonthField from '~/components/form-input/vee-validate/YearMonthField.vue';
  import Button from '~/components/shared/Button.vue';
  import { useRentalItem } from '~/composables/board/inventory/add-new-item/steps/useRentalItem';

  const { rentalItemId, itemName, error } = await useRentalItem().get();

  const yearMonthSchema = yupObject({
    year: yupNumber()
      .integer()
      .min(1900)
      .max(dayjs().year(), 'Year cannot be in the future')
      .required('Year is required'),
    month: yupNumber().integer().min(1).max(12).required('Month is required'),
  }).default(undefined);

  const newGearSchema = yupObject({
    description: yupString(),
    quantity: yupNumber().integer().min(1).required('Quantity is required'),
    purchaseDate: yearMonthSchema
      .required('Purchase date is required')
      .default({ year: dayjs().year(), month: dayjs().month() + 1 }),
    productionDate: yearMonthSchema,
    lifespan: yupNumber().integer().min(0).required('Lifespan is required'),
  });

  const { handleSubmit, values } = useForm({
    validationSchema: toTypedSchema(newGearSchema),
  });

  const onSubmit = handleSubmit(() => {
    console.log('Submitting new gear with rental item ID:', rentalItemId.value);
  });
</script>

<template>
  <Layout current-step="NewGear">
    <p v-if="itemName === undefined"><b>Error:</b> {{ error?.message }}</p>
    <template v-else>
      <h2>{{ itemName }}</h2>
      <form
        id="new-gear-form"
        class="w-full"
        data-testId="new-gear-form"
        @submit.prevent="onSubmit">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2">
          <TextField
            label="Description/details"
            name="description"
            placeholder="Petzl Attache"
            data-testId="description" />

          <NumberField
            label="Quantity *"
            name="quantity"
            placeholder="1"
            data-testId="quantity" />

          <YearMonthField label="Purchase date *" name="purchaseDate" />

          <YearMonthField label="Production date" name="productionDate" />

          <NumberField label="Lifespan (in years) *" name="lifespan">
            <template #label-text-alt>
              <div
                class="tooltip tooltip-left sm:tooltip-top"
                data-tip="Setting the lifespan to '0' means the item has no (or indefinite) lifespan">
                <span class="material-symbols-outlined"> info </span>
              </div>
            </template>
          </NumberField>
        </div>
      </form>
      <pre>{{ values }}</pre>
    </template>

    <template #next>
      <Button
        v-if="itemName !== undefined"
        class="btn btn-primary"
        type="submit"
        form="new-gear-form">
        Submit
      </Button>
    </template>
  </Layout>
</template>
