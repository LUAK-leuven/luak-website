<script setup lang="ts" generic="Key extends string, Label extends string">
  const props = withDefaults(
    defineProps<{
      label: string;
      name: string;
      values: [Key, Label][];
      defaultOption: Key | undefined;
      disabledOption?: Label | undefined;
      placeholder?: string;
      disabled?: boolean;
    }>(),
    {
      placeholder: 'text',
      disabled: false,
      disabledOption: undefined,
    },
  );

  const { value, errorMessage } = useField<Key | undefined>(
    () => props.name,
    undefined,
    { initialValue: props.defaultOption },
  );
</script>
<template>
  <div class="form-control w-full">
    <div v-if="label" class="label">
      <span class="label-text">{{ label }}</span>
    </div>
    <select
      v-model="value"
      class="select select-bordered"
      :class="{ 'select-error': errorMessage }"
      :name="props.name"
      :disabled="props.disabled">
      <option
        v-if="disabledOption"
        :value="undefined"
        disabled
        :selected="defaultOption === undefined">
        {{ disabledOption }}
      </option>
      <option
        v-for="option in props.values"
        :key="option[0]"
        :value="option[0]">
        {{ option[1] }}
      </option>
    </select>
    <span v-if="errorMessage" class="text-error" data-testId="error-message">
      {{ errorMessage }}
    </span>
  </div>
</template>
