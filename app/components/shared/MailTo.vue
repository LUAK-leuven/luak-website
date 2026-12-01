<script setup lang="ts">
  defineProps<{ email: string; subject?: string; body?: string }>();
</script>
<template>
  <a :href="`mailto:${email}?subject=${subject ?? ''}&body=${body ?? ''}`">
    {{ email }}
  </a>
</template>
