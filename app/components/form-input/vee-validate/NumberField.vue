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
    }>(),
    {
      placeholder: '',
      disabled: false,
      label: undefined,
      autocomplete: undefined,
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
    :autocomplete="autocomplete">
    <template #label-start>
      <slot name="label-start" />
    </template>
    <template #label-end>
      <slot name="label-end" />
    </template>
    <template #label-text-alt>
      <slot name="label-text-alt" />
    </template>
  </NumberField>
</template>
