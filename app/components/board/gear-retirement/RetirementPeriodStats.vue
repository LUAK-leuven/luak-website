<script setup lang="ts">
  import Button from '~/components/shared/Button.vue';

  defineProps<{
    title: string;
    value: string;
    valueClass?: string;
    selected: boolean;
  }>();

  const emit = defineEmits<{
    click: [];
  }>();
</script>
<template>
  <Button
    class="h-fit stats shadow min-w-fit"
    :class="{ 'border-2 border-primary': selected }"
    @click="emit('click')">
    <div class="stat">
      <div class="stat-title">{{ title }}</div>
      <div class="stat-value" :class="valueClass">{{ value }}</div>
    </div>
  </Button>
</template>
