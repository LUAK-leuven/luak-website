import { expect } from 'vitest';

import { createMemberId } from '#shared/api/rest/rental/MemberId';
import type { RentalItemId } from '#shared/api/rest/rentalItem';
import type { RentalRepository } from '#shared/domain/rental/repository';
import { anActiveRental, aRentedItem } from '#test/builders/rental';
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
        rentalRepo(),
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

// Adds a rental with 3 outstanding and a fully returned rental for the same item.
const addRentalsOfTopo = async (
  userTestService: TestUserService,
  rentalRepository: RentalRepository,
  rentalItemId: RentalItemId,
) => {
  const boardMemberId = await userTestService.getUserId('boardMember');
  const memberId = await userTestService.getUserId('unpaidMembership');

  const outstandingRentalId = await rentalRepository.save(
    anActiveRental({
      boardMemberId,
      memberId: createMemberId(memberId),
      rentedItems: [
        aRentedItem({
          id: rentalItemId,
          rentedAmount: 5,
          returnedAmount: 1,
          lostAmount: 1,
        }),
      ],
    }),
  );

  await rentalRepository.save(
    anActiveRental({
      boardMemberId,
      memberId: createMemberId(memberId),
      rentedItems: [
        aRentedItem({
          id: rentalItemId,
          rentedAmount: 2,
          returnedAmount: 2,
          lostAmount: 0,
        }),
      ],
    }),
  );

  return outstandingRentalId;
};
