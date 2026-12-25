<script setup lang="ts">
  import { useContentDocument } from '~/composables/content/useContentDocument';
  definePageMeta({
    layout: 'picture',
  });

  const doc = await useContentDocument('news');
</script>

<template>
  <PagesPictureDetailPage :doc="doc" :back-to="{ name: 'news' }" />
</template>
