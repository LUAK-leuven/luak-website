import type { OutstandingAmount } from '#shared/api/rest/availability';
import type { LostAmount } from '#shared/api/rest/rental/rentedItem/LostAmount';
import type { RentedAmount } from '#shared/api/rest/rental/rentedItem/RentedAmount';
import type { ReturnedAmount } from '#shared/api/rest/rental/rentedItem/ReturnedAmount';
import type {
  RentalItemId,
  RentalItemName,
  RentalItemType,
} from '#shared/api/rest/rentalItem';

export type RentedItem = {
  id: RentalItemId;
  name: RentalItemName;
  rentedAmount: RentedAmount;
  returnedAmount: ReturnedAmount;
  lostAmount: LostAmount;
  outstandingAmount: OutstandingAmount;
  type: RentalItemType;
};
