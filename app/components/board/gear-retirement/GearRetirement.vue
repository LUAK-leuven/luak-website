<script setup lang="ts">
  import type { GearRetirementInfo } from '#shared/api/rest/gear';
  import GearList from '~/components/board/gear-retirement/GearList.vue';
  import type { RetirementPeriod } from '~/components/board/gear-retirement/getRetirementPeriods';
  import {
    getRetirementPeriods,
    retirementPeriodsSchema,
  } from '~/components/board/gear-retirement/getRetirementPeriods';
  import PeriodsSelection from '~/components/board/gear-retirement/PeriodsSelection.vue';

  const props = defineProps<{ retirementInfo: GearRetirementInfo[] }>();

  const retirementPeriods = getRetirementPeriods(props.retirementInfo);

  const selectedPeriod = useUrlState<RetirementPeriod>('period', (value) => {
    const result = retirementPeriodsSchema.safeParse(value);
    return result.success ? result.data : 'Overdue';
  });
</script>

<template>
  <h2>Select a period</h2>

  <PeriodsSelection v-model="selectedPeriod" :periods="retirementPeriods" />

  <GearList :items="retirementPeriods[selectedPeriod].items" />
</template>
