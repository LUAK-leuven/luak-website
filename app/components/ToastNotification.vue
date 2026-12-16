<script setup lang="ts">
  import Button from '~/components/shared/Button.vue';

  defineProps<{
    toast: Toast;
  }>();
</script>

<template>
  <div
    class="alert relative flex flex-row justify-between w-full border-0"
    :class="{
      'alert-info': toast.type === 'info',
      'alert-success': toast.type === 'success',
      'alert-warning': toast.type === 'warning',
      'alert-error': toast.type === 'error',
    }"
    role="alert"
    data-testId="toast"
    @mouseenter="toast.pause()"
    @mouseleave="toast.resume()">
    <p class="m-0 min-w-0 whitespace-normal">
      {{ toast.message }}
    </p>
    <Button
      class="btn btn-sm btn-circle btn-ghost text-xl self-center items-end"
      data-testId="toast-close-button"
      @click="toast.close()">
      ✕
    </Button>
    <div
      class="absolute bottom-0 left-0 h-2 rounded-full bg-current opacity-50 transition-[width] duration-100 ease-linear"
      :style="{ width: `${toast.progress * 100}%` }"
      data-testId="toast-progress" />
  </div>
</template>
