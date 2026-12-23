import type { BorrowDate, RentalId } from '#shared/api/rest/rental';
import type { RentedItem } from '#shared/domain/rental/RentedItem';

export type Rental = {
  id: RentalId;
  depositReturned: boolean;
  rentedItems: RentedItem[];
  borrowDate: BorrowDate;
};
