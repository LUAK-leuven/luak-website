<script setup lang="ts">
  import type { Step } from '~/utils/board/inventory/add-new-item/Step';

  defineProps<{ step: Step }>();
</script>
<template>
  <div class="absolute top-3 left-0 flex flex-row justify-center w-full">
    <ul class="steps sm:w-4/5">
      <li class="step" :class="{ 'step-secondary': step >= 1 }"></li>
      <li class="step" :class="{ 'step-secondary': step >= 2 }"></li>
      <li class="step" :class="{ 'step-secondary': step >= 3 }"></li>
      <li class="step" :class="{ 'step-secondary': step >= 4 }"></li>
    </ul>
  </div>

  <div class="h-8" />
</template>
