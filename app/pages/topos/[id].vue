<script setup lang="ts">
  import { createTopoId, type TopoDetails } from '#shared/api/rest/topo';
  import BackButton from '~/components/shared/BackButton.vue';
  import TopoCondition from '~/components/topoLibrary/TopoCondition.vue';

  definePageMeta({ middleware: 'active-member-guard' });

  const topoId = createTopoId(useRoute('topos-id').params.id);
  const { data, pending, error } = await useLazyFetch<TopoDetails>(
    `/api/topos/${topoId}`,
    {
      method: 'get',
    },
  );
</script>

<template>
  <FullPageCard :title="undefined">
    <BackButton class="absolute top-10 left-10" :to="undefined" />

    <div class="h-2"></div>

    <PagesWithLazyResource
      v-slot="{ data: topo }"
      :data="data"
      :is-loading="pending"
      :error="error?.message">
      <div class="flex flex-col items-center mb-4">
        <h2 data-testId="title">{{ topo.title }}</h2>
        <i class="text-sm" data-testId="authors">
          {{ topo.authors.join(', ') }}
        </i>
      </div>

      <hr />

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-2 gap-y-3 mt-2 mb-4">
        <p v-if="topo.details" class="sm:col-span-2" data-testId="details">
          {{ topo.details }}
        </p>
        <TopoLibraryTopoDetailItem name="Types of climbing">
          <span data-testId="types-of-climbing">
            {{ topo.typesOfClimbing.join(', ') }}
          </span>
        </TopoLibraryTopoDetailItem>
        <TopoLibraryTopoDetailItem name="Countries">
          <span data-testId="countries">{{ topo.countries.join(', ') }}</span>
        </TopoLibraryTopoDetailItem>
        <TopoLibraryTopoDetailItem name="Condition">
          <TopoCondition
            :topo-condition="topo.condition"
            data-testId="condition" />
        </TopoLibraryTopoDetailItem>
        <TopoLibraryTopoDetailItem name="Amount">
          <span class="badge badge-ghost" data-testId="amount">
            {{ topo.amount }}
          </span>
        </TopoLibraryTopoDetailItem>
        <TopoLibraryTopoDetailItem name="Languages">
          <span data-testId="languages">{{ topo.languages.join(', ') }}</span>
        </TopoLibraryTopoDetailItem>
        <TopoLibraryTopoDetailItem name="Place in library">
          <span data-testId="place-in-library">{{
            topo.placeInLibrary ?? 'N/A'
          }}</span>
        </TopoLibraryTopoDetailItem>
        <TopoLibraryTopoDetailItem name="Tags">
          <span data-testId="tags">{{ topo.tags.join(', ') }}</span>
        </TopoLibraryTopoDetailItem>
        <TopoLibraryTopoDetailItem name="Year published">
          <span class="badge badge-info" data-testId="year-published">
            {{ topo.yearPublished ?? 'N/A' }}
          </span>
        </TopoLibraryTopoDetailItem>
      </div>
      <hr class="my-3" />
      <div class="flex flex-row justify-center">
        <i class="text-sm w-fit">{{ topo.id }}</i>
      </div>
    </PagesWithLazyResource>
  </FullPageCard>
</template>
