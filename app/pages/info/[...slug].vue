<script setup lang="ts">
  import { useContentDocument } from '~/composables/content/useContentDocument';
  const doc = await useContentDocument('infoPages');
</script>

<template>
  <PagesTextDetailPage :doc="doc" />
</template>
