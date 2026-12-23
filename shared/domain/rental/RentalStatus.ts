import dayjs from 'dayjs';

import { RentalStatus } from '#shared/api/rest/rental';
import type { Rental } from '#shared/domain/rental/Rental';
import { outstandingAmount } from '#shared/domain/rental/RentedItem';

export const computeStatus = (rental: Rental): RentalStatus => {
  if (isReserved(rental)) return RentalStatus.reserved;

  let isAllReturned = true;
  let isAnyReturned = false;
  for (const item of rental.rentedItems) {
    if (!allReturned(item)) isAllReturned = false;
    if (anyReturned(item)) isAnyReturned = true;
  }

  if (rental.depositReturned && isAllReturned) return RentalStatus.returned;
  if (rental.depositReturned || isAnyReturned)
    return RentalStatus.partiallyReturned;
  return RentalStatus.notReturned;
};

const isReserved = (rental: Rental): boolean => {
  return rental.borrowDate > today;
};

const today = dayjs().format('YYYY-MM-DD');

const anyReturned = (item: Rental['rentedItems'][number]): boolean => {
  return item.returnedAmount > 0;
};

const allReturned = (item: Rental['rentedItems'][number]): boolean => {
  return outstandingAmount(item) === 0;
};
