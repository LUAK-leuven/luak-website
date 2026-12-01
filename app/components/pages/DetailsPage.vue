<script setup lang="ts" generic="T extends { id: EntityId } | null | undefined">
  import type { RoutesNamedLocations } from '@typed-router';

  import BackButton from '~/components/shared/BackButton.vue';

  withDefaults(
    defineProps<{
      title?: string | undefined;
      subTitle: (data: NonNullable<T>) => string;
      data: T;
      isLoading: boolean;
      error?: string | undefined;
      backTo?: RoutesNamedLocations | undefined;
      defaultError?: string | undefined;
    }>(),
    {
      defaultError: undefined,
      title: undefined,
      error: undefined,
      backTo: undefined,
    },
  );
</script>
<template>
  <FullPageCard :title="title">
    <BackButton v-if="backTo" class="absolute top-10 left-10" :to="backTo" />

    <PagesWithLazyResource
      v-slot="{ data: data_ }"
      :data="data"
      :is-loading="isLoading"
      :error="error"
      :default-error="defaultError">
      <div class="flex flex-col items-center mb-4">
        <h2 class="mt-0">{{ subTitle(data_) }}</h2>
        <i class="text-sm" data-testId="detailsPage.id">{{ data_.id }}</i>
      </div>
      <hr class="my-3" />
      <slot :data="data_" />
    </PagesWithLazyResource>
  </FullPageCard>
</template>
