<script setup lang="ts">
  import type { Step } from '~/utils/board/inventory/add-new-item/Step';

  const step = defineModel<Step>('step', { required: true });
</script>
<template>
  <p class="text-center">A new topo or a copy of an existing one?</p>
</template>
