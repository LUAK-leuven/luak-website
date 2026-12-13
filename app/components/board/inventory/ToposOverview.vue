<script lang="ts" setup>
  import { refDebounced } from '@vueuse/core';

  import RentalItemsTable from '~/components/board/inventory/RentalItemsTable.vue';
  import Text from '~/components/form-input/Text.vue';
  import WithLazyResource from '~/components/pages/WithLazyResource.vue';

  const { data, status, error } = useLazyFetch('/api/inventory', {
    method: 'get',
    query: { itemType: 'topo', includeArchived: 'true' },
  });
  const searchInput = ref<string>();
  const searchTerm = refDebounced(searchInput, 250);

  const filteredTopos_ = computed(() =>
    data.value?.filter((item) => fuzzySearch(item.name, searchTerm.value)),
  );
</script>

<template>
  <Text
    v-model="searchInput"
    class="mb-2"
    label="Search by name"
    placeholder="Search by name ..." />

  <WithLazyResource
    :data="filteredTopos_"
    :is-loading="status === 'pending'"
    :error="error?.message">
    <template #loading>
      <div class="flex justify-center items-center py-10 mb-[80vh]">
        <span class="loading loading-spinner loading-lg" />
      </div>
    </template>

    <template #default="{ data: filteredTopos }">
      <div v-if="filteredTopos.length === 0" class="text-center py-10">
        <p>No topos found matching your criteria.</p>
      </div>

      <RentalItemsTable :items="filteredTopos" />
    </template>
  </WithLazyResource>
</template>
