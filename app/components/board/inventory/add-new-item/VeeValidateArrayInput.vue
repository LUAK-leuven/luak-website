<script setup lang="ts" generic="T extends string">
  import ArrayInput from '~/components/board/inventory/add-new-item/ArrayInput.vue';
  const props = defineProps<{
    readonly name: string;
    readonly label: string;
    readonly existingValues: T[];
    readonly createValue: (text: string) => T;
  }>();

  const { value, errorMessage } = useField<T[]>(() => props.name, undefined, {
    initialValue: [],
  });
</script>
<template>
  <ArrayInput
    :label="label"
    :existing-values="existingValues"
    :create-value="createValue"
    :error-message="errorMessage"
    @update:model-value="value = Array.from($event)" />
</template>
