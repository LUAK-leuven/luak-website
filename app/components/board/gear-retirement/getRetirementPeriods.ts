import dayjs from 'dayjs';
import { enum as zodEnum, type infer as ZodInfer } from 'zod';

import { type GearRetirementInfo, RetirementDate } from '#shared/api/rest/gear';
import { createRecord } from '#shared/utils/utils';

export const retirementPeriods = [
  'Missing Info',
  'Overdue',
  '< 1 year',
  '1-2 years',
  '3-5 years',
  '> 5 years',
] as const;
export const retirementPeriodsSchema = zodEnum(retirementPeriods);
export type RetirementPeriod = ZodInfer<typeof retirementPeriodsSchema>;

export type RetirementPeriods = Record<
  RetirementPeriod,
  { amount: number; items: GearRetirementInfo[] }
>;

export const getRetirementPeriods = (gear: GearRetirementInfo[]) => {
  return gear.reduce(
    (acc, item) => {
      const period = getPeriod(item);

      if (period === undefined) {
        console.warn('Invalid item for retirement');
        return acc;
      }

      return update(acc, period, item);
    },
    createRecord(retirementPeriods, () => ({
      amount: 0,
      items: [] as GearRetirementInfo[],
    })),
  );
};

const update = (
  record: RetirementPeriods,
  key: RetirementPeriod,
  item: GearRetirementInfo,
): RetirementPeriods => ({
  ...record,
  [key]: {
    amount: record[key].amount + item.amount,
    items: [...record[key].items, item],
  },
});

const getPeriod = (item: GearRetirementInfo): RetirementPeriod | undefined => {
  if (item.retirementDate === RetirementDate.Infinite) return undefined;
  if (item.retirementDate === RetirementDate.MissingInfo) return 'Missing Info';

  const now = dayjs();
  const retirementDate = dayjs(item.retirementDate);

  if (now.isAfter(retirementDate)) return 'Overdue';
  if (now.add(1, 'year').isAfter(retirementDate)) return '< 1 year';
  if (now.add(2, 'years').isAfter(retirementDate)) return '1-2 years';
  if (now.add(5, 'years').isAfter(retirementDate)) return '3-5 years';
  return '> 5 years';
};
