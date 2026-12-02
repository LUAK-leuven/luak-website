<script setup lang="ts">
  defineProps<{
    label: string;
    placeholder?: string | undefined;
    errorMessage?: string | undefined;
  }>();

  const model = defineModel<string | undefined>({ required: true });
</script>
<template>
  <div class="form-control">
    <label class="label">
      <span class="label-text">{{ label }}:</span>
    </label>
    <textarea
      v-model="model"
      class="textarea textarea-bordered"
      :class="{ 'textarea-error': errorMessage }"
      :placeholder="placeholder" />
    <p v-if="errorMessage" class="m-0 text-error">{{ errorMessage }}</p>
  </div>
</template>
