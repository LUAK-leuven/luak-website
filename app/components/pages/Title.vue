<script setup lang="ts">
  defineProps<{ title: string }>();
</script>
<template>
  <h1 class="w-full text-center text-5xl mt-16 mb-10" data-testId="page.title">
    {{ title }}
  </h1>
</template>
