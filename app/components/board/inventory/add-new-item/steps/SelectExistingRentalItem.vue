<script setup lang="ts">
  import {
    createRentalItemId,
    createRentalItemName,
    type RentalItemId,
    type RentalItemName,
  } from '#shared/api/rest/rental/rentalItem';
  import Layout from '~/components/board/inventory/add-new-item/Layout.vue';
  import SearchableSelect from '~/components/form-input/SearchableSelect.vue';
  import Button from '~/components/shared/Button.vue';
  import { useRentalItemId } from '~/composables/board/inventory/add-new-item/steps/useRentalItemId';
  import { useSteps } from '~/composables/board/inventory/add-new-item/useSteps';

  type RentalItem = { id: RentalItemId; name: RentalItemName };

  const supabase = useSupabaseClient();
  const { data, error } = await useLazyAsyncData(
    'select-existing-gear-item',
    async (): Promise<RentalItem[]> => {
      const { data } = await supabase
        .from('RentalItems')
        .select('id, name')
        .eq('item_type', 'gear')
        .order('name')
        .throwOnError();

      return data.map(({ id, name }) => ({
        id: createRentalItemId(id),
        name: createRentalItemName(name),
      }));
    },
  );

  const filteredItems = (searchQuery: string | undefined) =>
    data.value?.filter(({ name }) => search(name, searchQuery));

  const { stepId } = useSteps();
  const { rentalItemId } = useRentalItemId();

  const selectedItem = ref<RentalItem>();

  const nextStep = () => {
    if (selectedItem.value === undefined) {
      console.error('No rental item selected');
      return;
    }
    rentalItemId.value = selectedItem.value.id;
    stepId.value = 'NewGear';
  };
</script>

<template>
  <Layout current-step="SelectExistingRentalItem">
    <SearchableSelect
      class="max-w-96"
      label="Select an item"
      placeholder="Search ..."
      :options-provider="filteredItems"
      :error-message="error?.message"
      :selected-item="selectedItem"
      @on-select="selectedItem = $event">
      <template #item="{ data: rentalItem }">
        <span class="px-3 py-2 m-0 rounded-md w-full shadow-sm">
          {{ rentalItem.name }}
        </span>
      </template>
      <template #selected-item="{ item }">
        <span class="badge badge-neutral">{{ item.name }}</span>
      </template>
    </SearchableSelect>

    <template #next>
      <Button
        class="btn btn-primary"
        :disabled="selectedItem === undefined"
        @click="nextStep">
        Next
      </Button>
    </template>
  </Layout>
</template>
