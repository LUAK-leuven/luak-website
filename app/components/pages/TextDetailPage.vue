<script setup lang="ts" generic="T extends Pick<ContentDocument, 'title'>">
  import type { ContentDocument } from '~/composables/content/useContentDocument';

  defineProps<{ doc: T }>();
</script>
<template>
  <FullPageCard :title="doc.title">
    <ContentRenderer class="nuxt-content w-full" :value="doc" />
  </FullPageCard>
</template>
