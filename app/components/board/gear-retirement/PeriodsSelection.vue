<script setup lang="ts">
  import {
    type RetirementPeriod,
    type RetirementPeriods,
    retirementPeriods,
  } from '~/components/board/gear-retirement/getRetirementPeriods';
  import RetirementPeriodStats from '~/components/board/gear-retirement/RetirementPeriodStats.vue';

  defineProps<{ periods: RetirementPeriods }>();

  const periodColors: Record<RetirementPeriod, string> = {
    Overdue: 'text-error',
    '< 1 year': 'text-warning',
    '1-2 years': 'text-success',
    '3-5 years': 'text-success',
    '> 5 years': 'text-success',
    'Missing Info': 'text-warning',
  };

  const selectedPeriod = defineModel<RetirementPeriod>({
    required: true,
  });
</script>

<template>
  <div class="flex flex-row justify-evenly flex-wrap gap-y-1 mb-5">
    <template v-for="period of retirementPeriods" :key="period">
      <RetirementPeriodStats
        :title="period"
        :value="periods[period].amount.toFixed()"
        :value-class="periodColors[period]"
        :selected="period === selectedPeriod"
        @click="selectedPeriod = period" />
    </template>
  </div>
</template>
