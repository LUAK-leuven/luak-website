<script setup lang="ts">
  import { useContentDocument } from '~/composables/content/useContentDocument';
  const doc = await useContentDocument('pages');
</script>
<template>
  <PagesTextDetailPage :doc="doc" />
</template>
