<script setup lang="ts">
  import { useField } from 'vee-validate';

  import NumberField from '~/components/form-input/NumberField.vue';

  const props = withDefaults(
    defineProps<{
      name: string;
      label?: string | undefined;
      placeholder?: string;
      disabled?: boolean;
      autocomplete?: AutoFillField | undefined;
      tooltip?: string | undefined;
    }>(),
    {
      placeholder: '',
      disabled: false,
      label: undefined,
      autocomplete: undefined,
      tooltip: undefined,
    },
  );

  const { value, errorMessage } = useField<number | undefined>(
    () => props.name,
  );
</script>

<template>
  <NumberField
    v-model="value"
    :label="label"
    :error="errorMessage"
    :placeholder="placeholder"
    :disabled="disabled"
    :autocomplete="autocomplete"
    :tooltip="tooltip">
    <template #label-start>
      <slot name="label-start" />
    </template>
    <template #label-end>
      <slot name="label-end" />
    </template>
  </NumberField>
</template>
