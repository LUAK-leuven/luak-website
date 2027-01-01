import dayjs from 'dayjs';
import { expect, test } from 'vitest';

import { createBorrowDate } from '#shared/api/rest/rental/BorrowDate';
import { RentalStatus } from '#shared/api/rest/rental/RentalStatus';
import { Rental } from '#shared/domain/rental/Rental';
import { aRandomRentalId, aRentedItem } from '#test/builders/rental';

test.describe('Rental status', () => {
  test('When all items are returned and deposit is returned, the status is "returned"', () => {
    const rental = aRental({
      depositReturned: true,
      rentedItems: [aRentedItem({ rentedAmount: 1, returnedAmount: 1 })],
    });

    expect(rental.status).toBe(RentalStatus.returned);
  });

  test('When no items are returned and deposit is not returned, the status is "not returned"', () => {
    const rental = aRental({
      depositReturned: false,
    });

    expect(rental.status).toBe(RentalStatus.notReturned);
  });

  test('When an item is returned, but not all, the status is "partially returned"', () => {
    const rental = aRental({
      depositReturned: true,
      rentedItems: [aRentedItem({ rentedAmount: 2, returnedAmount: 1 })],
    });

    expect(rental.status).toBe(RentalStatus.partiallyReturned);
  });

  test('When all items are returned, but not the deposit fee, the status is "partially returned"', () => {
    const rental = aRental({
      depositReturned: false,
      rentedItems: [aRentedItem({ rentedAmount: 1, returnedAmount: 1 })],
    });

    expect(rental.status).toBe(RentalStatus.partiallyReturned);
  });
});

type RentalArgs = ConstructorParameters<typeof Rental>[0];

const aRental = (args: Partial<RentalArgs> = {}): Rental => {
  const defaultRentalArgs: RentalArgs = {
    id: aRandomRentalId(),
    depositReturned: false,
    rentedItems: [],
    borrowDate: createBorrowDate(dayjs()),
  };
  return new Rental({ ...defaultRentalArgs, ...args });
};
