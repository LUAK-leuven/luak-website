<script setup lang="ts">
  import {
    createRentalItemId,
    createRentalItemName,
    type RentalItemId,
    type RentalItemName,
  } from '#shared/api/rest/rental/rentalItem';
  import Layout from '~/components/board/inventory/add-new-item/Layout.vue';
  import SearchableSelect from '~/components/form-input/SearchableSelect.vue';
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

  const onSelectItem = (item: RentalItem) => {
    stepId.value = 'WIP';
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
      @on-select="onSelectItem">
      <template #item="{ data: rentalItem }">
        <p class="px-3 py-2 m-0 rounded-md w-full shadow-sm">
          {{ rentalItem.name }}
        </p>
      </template>
    </SearchableSelect>
  </Layout>
</template>
