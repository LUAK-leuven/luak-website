import dayjs from 'dayjs';

import type { BorrowDate } from '#shared/api/rest/rental/BorrowDate';
import type { RentalId } from '#shared/api/rest/rental/rental';
import { RentalStatus } from '#shared/api/rest/rental/RentalStatus';
import type { RentedItem } from '#shared/domain/rental/RentedItem';

export class Rental {
  readonly id: RentalId;
  readonly depositReturned: boolean;
  readonly rentedItems: RentedItem[];
  readonly borrowDate: BorrowDate;

  constructor(args: {
    id: RentalId;
    depositReturned: boolean;
    rentedItems: RentedItem[];
    borrowDate: BorrowDate;
  }) {
    this.id = args.id;
    this.depositReturned = args.depositReturned;
    this.rentedItems = args.rentedItems;
    this.borrowDate = args.borrowDate;
  }

  get status(): RentalStatus {
    if (this.isReserved()) return RentalStatus.reserved;

    let isAllReturned = true;
    let isAnyReturned = false;
    for (const item of this.rentedItems) {
      if (!item.isAllReturned()) isAllReturned = false;
      if (item.isAnyReturned()) isAnyReturned = true;
    }

    if (this.depositReturned && isAllReturned) return RentalStatus.returned;
    if (this.depositReturned || isAnyReturned)
      return RentalStatus.partiallyReturned;
    return RentalStatus.notReturned;
  }

  private readonly isReserved = (): boolean => {
    return this.borrowDate > this.today();
  };

  private readonly today = () => dayjs().format('YYYY-MM-DD');
}
