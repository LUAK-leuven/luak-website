import { createDepositFee } from '#shared/api/rest/rental/DepositFee';
import {
  createRentalItemName,
  RentalItemType,
  type UnsavedRentalItem,
} from '#shared/api/rest/rentalItem';
import { randomInt, randomOf } from '#shared/utils/utils';

export const anUnsavedRentalItem = (
  args: Partial<{
    name: string;
    depositFee: number;
    type: RentalItemType;
  }> = {},
): UnsavedRentalItem => {
  const defaultValues = {
    name: 'A Rental Item',
    depositFee: randomInt(0, 100),
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
    type: randomOf(Object.keys(RentalItemType)) as RentalItemType,
  };
  return {
    name: createRentalItemName(args.name ?? defaultValues.name),
    depositFee: createDepositFee(args.depositFee ?? defaultValues.depositFee),
    type: args.type ?? defaultValues.type,
  };
};
