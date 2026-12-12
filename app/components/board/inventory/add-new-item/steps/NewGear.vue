<script setup lang="ts">
  import Layout from '~/components/board/inventory/add-new-item/Layout.vue';
  import NumberField from '~/components/form-input/vee-validate/NumberField.vue';
  import TextField from '~/components/form-input/vee-validate/TextField.vue';
  import YearMonthField from '~/components/form-input/vee-validate/YearMonthField.vue';
  import Button from '~/components/shared/Button.vue';
  import { useRentalItem } from '~/composables/board/inventory/add-new-item/steps/useRentalItem';

  const { rentalItemId, itemName, error } = await useRentalItem().get();

  const onSubmit = () => {
    console.log('Submitting new gear with rental item ID:', rentalItemId.value);
  };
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

          <NumberField label="Lifespan (in years) *" name="lifespan" />
        </div>
      </form>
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
