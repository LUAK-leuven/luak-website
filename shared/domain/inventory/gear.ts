import dayjs from 'dayjs';

import {
  LifeSpanInYears,
  type ProductionDate,
  type PurchaseDate,
  RetirementDate,
} from '#shared/api/rest/gear';
import { createRetirementDate } from '#shared/api/rest/gear';

export const calculateRetirementDate = (args: {
  purchaseDate: PurchaseDate | undefined;
  productionDate: ProductionDate | undefined;
  lifeSpan: LifeSpanInYears;
}): RetirementDate => {
  if (args.lifeSpan === LifeSpanInYears.Infinite)
    return RetirementDate.Infinite;
  const startDate = args.purchaseDate
    ? dayjs(args.purchaseDate)
    : args.productionDate
      ? dayjs(args.productionDate).add(1, 'year')
      : undefined;
  if (!startDate) return RetirementDate.MissingInfo;
  return createRetirementDate(
    startDate.add(args.lifeSpan, 'y').format('YYYY-MM-DD'),
  );
};
