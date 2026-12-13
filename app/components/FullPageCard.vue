<script setup lang="ts">
  import Title from '~/components/pages/Title.vue';

  defineProps<{ title: string | undefined }>();
</script>

<template>
  <div class="relative w-full flex flex-col flex-wrap items-center">
    <Title v-if="title" :title="title" />
    <page-card :class="{ 'mt-10': title === undefined }">
      <slot />
    </page-card>
  </div>
</template>
