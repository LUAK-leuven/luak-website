import type {
  RentalItemId,
  RentalItemName,
  RentalItemType,
} from '#shared/api/rest/rentalItem';

export type RentedItem = {
  readonly id: RentalItemId;
  readonly name: RentalItemName;
  readonly rentedAmount: number;
  readonly returnedAmount: number;
  readonly lostAmount: number;
  readonly type: RentalItemType;
};

export const outstandingAmount = (item: RentedItem): number => {
  return item.rentedAmount - item.returnedAmount - item.lostAmount;
};
