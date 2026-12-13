<script setup lang="ts">
  import dayjs from 'dayjs';

  import { type Month, type YearMonth, yearSchema } from '#shared/types/common';

  withDefaults(
    defineProps<{
      label?: string | undefined;
      error?: string | undefined;
    }>(),
    {
      label: undefined,
      error: undefined,
    },
  );

  const model = defineModel<YearMonth | undefined>();

  const selectedYear = ref<number | undefined>(model.value?.year);
  const selectedMonth = ref<Month | undefined>(model.value?.month);

  const months: Month[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const isMonth = (value: number): value is Month =>
    months.some((month) => month === value);
  const monthOptions = months.map((value) => ({
    value,
    label: dayjs()
      .startOf('year')
      .month(value - 1)
      .format('MMMM'),
  }));

  const toYearMonth = (
    year: number | undefined,
    month: number | undefined,
  ): YearMonth | undefined => {
    const parsedYear = yearSchema.safeParse(year);
    if (!parsedYear.success || month === undefined || !isMonth(month)) {
      return undefined;
    }
    return { year: parsedYear.data, month };
  };

  watch([selectedYear, selectedMonth], ([year, month]) => {
    model.value = toYearMonth(year, month);
  });

  watch(model, (value) => {
    if (value === undefined) return;
    selectedYear.value = value.year;
    selectedMonth.value = value.month;
  });
</script>

<template>
  <div class="form-control w-full">
    <div v-if="label" class="label">
      <span class="label-text">{{ label }}</span>
    </div>
    <div class="flex flex-row gap-2">
      <select
        v-model="selectedMonth"
        class="select select-bordered w-full"
        :class="{ 'select-error': error }"
        data-testId="year-month.month">
        <option :value="undefined" selected disabled>Month</option>
        <option
          v-for="option in monthOptions"
          :key="option.value"
          :value="option.value">
          {{ option.label }}
        </option>
      </select>

      <SharedInputNumber
        v-model="selectedYear"
        class="input input-bordered w-full"
        :class="{ 'input-error': error }"
        placeholder="YYYY"
        data-testId="year-month.year" />
    </div>
    <span v-if="error" class="text-error" data-testId="error-message">
      {{ error }}
    </span>
  </div>
</template>
