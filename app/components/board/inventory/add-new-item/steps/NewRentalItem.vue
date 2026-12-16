<script setup lang="ts">
  import Layout from '~/components/board/inventory/add-new-item/Layout.vue';
  import NumberField from '~/components/form-input/vee-validate/NumberField.vue';
  import TextField from '~/components/form-input/vee-validate/TextField.vue';
  import Button from '~/components/shared/Button.vue';

  const onSubmit = () => {};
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
