import { expect } from 'vitest';

import { createRentedAmount } from '#shared/api/rest/rental/rentedItem/RentedAmount';
import type { RentalItemId } from '#shared/api/rest/rentalItem';
import { aRentalInput } from '#test/builders/rental';
import type { TestDao } from '#test/testDao';
import { testUsers } from '#test/TestUser';
import type { TestUserService } from '#test/TestUserService';
import { integrationTest } from '#test/vitest/fixtures';

integrationTest.describe('getRentalsFor', () => {
  integrationTest(
    'returns rentals that still have items out, with outstanding amount and member name',
    async ({
      services: {
        userTestService,
        testDao,
        prodServices: { rentalRepo },
      },
    }) => {
      const { rentalItemId } = await testDao().addTopo({ amount: 5 });
      const outstandingRentalId = await addRentalsOfTopo(
        userTestService(),
        testDao(),
        rentalItemId,
      );

      const result = await rentalRepo().getRentalsFor(rentalItemId);

      expect(result).toEqual([
        {
          id: outstandingRentalId,
          rentedAmount: 3,
          memberName: testUsers.unpaidMembership.fullName,
        },
      ]);
    },
  );
});

// Adds a rental with 3 outstanding and a fully returned rental of the same item.
const addRentalsOfTopo = async (
  userTestService: TestUserService,
  testDao: TestDao,
  rentalItemId: RentalItemId,
) => {
  const boardMemberId = await userTestService.getUserId('boardMember');
  const memberId = await userTestService.getUserId('unpaidMembership');

  const outstandingRentalId = await testDao.addRental(
    aRentalInput({
      boardMemberId,
      memberId,
      rentedItems: [[rentalItemId, createRentedAmount(5)]],
    }),
  );
  await testDao.setRentedItemAmounts({
    rentalId: outstandingRentalId,
    rentalItemId,
    returnedAmount: 1,
    lostAmount: 1,
  });

  const returnedRentalId = await testDao.addRental(
    aRentalInput({
      boardMemberId,
      memberId,
      rentedItems: [[rentalItemId, createRentedAmount(2)]],
    }),
  );
  await testDao.setRentedItemAmounts({
    rentalId: returnedRentalId,
    rentalItemId,
    returnedAmount: 2,
    lostAmount: 0,
  });

  return outstandingRentalId;
};
