<script setup lang="ts">
  import dayjs from 'dayjs';

  import type { RetirementDate } from '#shared/api/rest/gear';

  const props = defineProps<{
    retirementDate: RetirementDate;
    isArchived: boolean;
    formatDate?: (date: RetirementDate) => string;
  }>();

  const badge = computed<[string, string]>(() => {
    if (props.isArchived) return ['badge-ghost', '-'];
    if (props.retirementDate === 'infinite') return ['badge-ghost', '-'];
    if (props.retirementDate === 'missing info') return ['badge-warning', '⚠'];

    const today = dayjs();
    const retirementDate = dayjs(props.retirementDate);
    const formattedDate = retirementDate.format('MMM YYYY');

    if (today.isAfter(retirementDate)) return ['badge-error', formattedDate];
    if (today.isAfter(retirementDate.subtract(1, 'year')))
      return ['badge-warning', formattedDate];
    return ['badge-success', formattedDate];
  });
</script>
<template>
  <span class="badge" :class="badge[0]">
    {{ badge[1] }}
  </span>
</template>
