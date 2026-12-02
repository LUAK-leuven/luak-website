<script setup lang="ts">
  import { type Country, createCountry } from '#shared/api/rest/topo';
  import ArrayInput from '~/components/board/inventory/add-new-item/ArrayInput.vue';

  defineProps<{
    readonly existingCountries: Country[];
  }>();
</script>

<template>
  <ArrayInput
    :existing-values="existingCountries"
    label="Country *"
    :create-value="createCountry" />
</template>
