import {
  type UnsavedGearItem,
  unsavedGearItemSchema,
} from '#shared/api/rest/gear';
import {
  createRentalItemId,
  type RentalItemId,
} from '#shared/api/rest/rental/rentalItem';

export const anUnsavedGearItem = (
  args: Partial<{
    rentalItemId: RentalItemId;
    details: string;
    purchaseDate: string;
    productionDate: string | undefined;
    amount: number;
    lifeSpanInYears: number | 'infinite';
  }> = {},
): UnsavedGearItem => {
  const rentalItemId =
    'rentalItemId' in args
      ? args.rentalItemId
      : createRentalItemId(crypto.randomUUID());
  const details = 'details' in args ? args.details : '';
  const purchaseDate =
    'purchaseDate' in args ? args.purchaseDate : '2022-08-12';
  const productionDate =
    'productionDate' in args ? args.productionDate : '2021-05-01';
  const amount = 'amount' in args ? args.amount : 1;
  const lifeSpan = 'lifeSpanInYears' in args ? args.lifeSpanInYears : 5;

  return unsavedGearItemSchema.parse({
    rentalItemId,
    details,
    purchaseDate,
    productionDate,
    amount,
    lifeSpan,
  });
};
