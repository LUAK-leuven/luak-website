<script setup lang="ts">
  import GearRetirement from '~/components/board/gear-retirement/GearRetirement.vue';
  import WithLazyResource from '~/components/pages/WithLazyResource.vue';
  import BackButton from '~/components/shared/BackButton.vue';

  const { data, error, pending } = useLazyFetch('/api/gear/retirement');
</script>
<template>
  <FullPageCard title="When will it retire?">
    <BackButton :to="{ name: 'board' }" />

    <WithLazyResource
      v-slot="{ data: retirementInfo }"
      :data="data"
      :is-loading="pending"
      :error="error?.message">
      <GearRetirement :retirement-info="retirementInfo" />
    </WithLazyResource>
  </FullPageCard>
</template>
