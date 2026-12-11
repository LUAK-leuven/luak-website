<script setup lang="ts">
  import { useField } from 'vee-validate';

  import YearMonthInput from '~/components/form-input/YearMonthInput.vue';

  const props = withDefaults(
    defineProps<{
      name: string;
      label: string;
    }>(),
    {},
  );

  const { value, errorMessage } = useField<YearMonth | undefined>(
    () => props.name,
  );
</script>

<template>
  <YearMonthInput v-model="value" :label="label" :error="errorMessage" />
</template>
