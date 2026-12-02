<script setup lang="ts">
  import TextArea from '~/components/form-input/TextArea.vue';

  const props = defineProps<{
    label: string;
    name: string;
    placeholder?: string;
  }>();

  // TODO: Show error message
  const { value, errorMessage } = useField<string | undefined>(
    () => props.name,
  );
</script>
<template>
  <TextArea v-model="value" :label="label" :placeholder="placeholder" />
</template>
