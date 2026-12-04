<script setup lang="ts">
  import { type Country, createCountry } from '#shared/api/rest/topo';
  import VeeValidateArrayInput from '~/components/board/inventory/add-new-item/VeeValidateArrayInput.vue';

  defineProps<{
    readonly existingCountries: Country[];
  }>();
</script>

<template>
  <VeeValidateArrayInput
    name="countries"
    :existing-values="existingCountries"
    label="Countries *"
    :create-value="createCountry" />
</template>
