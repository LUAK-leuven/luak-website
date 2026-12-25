<script setup lang="ts">
  import { useContentDocument } from '~/composables/content/useContentDocument';
  definePageMeta({
    layout: 'picture',
  });

  const doc = await useContentDocument('activities');
</script>

<template>
  <PagesPictureDetailPage :doc="doc" :back-to="{ name: 'activities' }" />
</template>
