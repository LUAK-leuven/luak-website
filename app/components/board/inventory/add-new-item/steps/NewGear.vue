<script setup lang="ts">
  import Layout from '~/components/board/inventory/add-new-item/Layout.vue';
  import NumberField from '~/components/form-input/vee-validate/NumberField.vue';
  import TextField from '~/components/form-input/vee-validate/TextField.vue';
  import YearMonthField from '~/components/form-input/vee-validate/YearMonthField.vue';
  import Button from '~/components/shared/Button.vue';
  import { useRentalItemId } from '~/composables/board/inventory/add-new-item/steps/useRentalItemId';

  const { rentalItemId } = useRentalItemId();

  const onSubmit = () => {
    console.log('Submitting new gear with rental item ID:', rentalItemId.value);
  };
</script>

<template>
  <Layout current-step="NewGear">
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
      </div>
    </form>

    <template #next>
      <Button class="btn btn-primary" type="submit" form="new-gear-form">
        Submit
      </Button>
    </template>
  </Layout>
</template>
