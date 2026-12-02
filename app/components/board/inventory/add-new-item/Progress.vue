<script setup lang="ts">
  import type { Progress } from '~/utils/board/inventory/add-new-item/Step';

  defineProps<{ progress: Progress }>();
</script>
<template>
  <div class="absolute top-3 left-0 flex flex-row justify-center w-full">
    <ul class="steps sm:w-4/5">
      <li class="step" :class="{ 'step-secondary': progress >= 1 }"></li>
      <li class="step" :class="{ 'step-secondary': progress >= 2 }"></li>
      <li class="step" :class="{ 'step-secondary': progress >= 3 }"></li>
      <li class="step" :class="{ 'step-secondary': progress >= 4 }"></li>
      <li class="step" :class="{ 'step-secondary': progress >= 5 }"></li>
    </ul>
  </div>

  <div class="h-4" />
</template>
