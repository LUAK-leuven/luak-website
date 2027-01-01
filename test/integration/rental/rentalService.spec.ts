import { expect } from 'vitest';

import { createDepositFee } from '#shared/api/rest/rental/DepositFee';
import { createRentedAmount } from '#shared/api/rest/rental/rentedItem/RentedAmount';
import { createRentalItemId } from '#shared/api/rest/rentalItem';
import { aRentalInput } from '#test/builders/rental';
import { integrationTest } from '#test/vitest/fixtures';

integrationTest(
  'Can create, update and edit a rental',
  async ({
    services: {
      userTestService,
      app: { rentalService },
    },
  }) => {
    const boardMemberId = await userTestService().getUserId('boardMember');
    const memberId = await userTestService().getUserId('unpaidMembership');

    const { id, error } = await rentalService().saveRental(
      aRentalInput({
        memberId,
        boardMemberId,
        rentedItems: [
          [
            createRentalItemId('3825a13b-0002-4d44-b7f8-e8d0d8730cd2'),
            createRentedAmount(3),
          ],
        ],
      }),
    );
    expect(error).toBeUndefined();
    if (!id) throw new Error('Rental ID is undefined');

    let rental = await rentalService().getRental(id);
    expect(rental.id).toBe(id);
    expect(rental.RentedItems).toHaveLength(1);
    expect(rental.RentedItems[0]!.rented_amount).toBe(3);

    // Update the rental
    const { error: updateError } = await rentalService().updateRental(id, {
      dateReturn: '2025-01-01',
      depositReturned: true,
      gear: [
        {
          id: createRentalItemId('3825a13b-0002-4d44-b7f8-e8d0d8730cd2'),
          returned_amount: 2,
        },
      ],
      topos: [],
      comments: 'Updated rental',
    });
    expect(updateError).toBeUndefined();

    rental = await rentalService().getRental(id);
    expect(rental.date_return).toBe('2025-01-01');
    expect(rental.deposit_returned).toBe(true);
    expect(rental.RentedItems[0]!.rented_amount).toBe(3);
    expect(rental.RentedItems[0]!.returned_amount).toBe(2);

    // Edit the rental
    const { error: editError } = await rentalService().editRental(id, {
      dateBorrow: '2024-01-01',
      dateReturn: '2025-01-01',
      contactInfo: undefined,
      depositFee: createDepositFee(100),
      gear: {
        [createRentalItemId('3825a13b-0002-4d44-b7f8-e8d0d8730cd2')]: 2,
      },
      topos: {},
      paymentMethod: 'cash',
      comments: 'Edited rental',
    });
    expect(editError).toBeUndefined();

    rental = await rentalService().getRental(id);
    expect(rental.date_borrow).toBe('2024-01-01');
    expect(rental.date_return).toBe('2025-01-01');
    expect(rental.deposit).toBe(100);
    expect(rental.RentedItems[0]!.rented_amount).toBe(2);
    expect(rental.RentedItems[0]!.returned_amount).toBe(2);
  },
);

integrationTest(
  'Updating a rental sets the returned amount of each item individually',
  async ({
    services: {
      rentalTestRepository,
      userTestService,
      testDao,
      app: { rentalService },
    },
  }) => {
    const [{ id: itemIdA }, { id: itemIdB }] =
      await rentalTestRepository().getRandomSeededGearRentalItems(2);
    const boardMemberId = await userTestService().getUserId('boardMember');
    const memberId = await userTestService().getUserId('unpaidMembership');

    const rentalId = await testDao().addRental(
      aRentalInput({
        boardMemberId,
        memberId,
        rentedItems: [
          [itemIdA, createRentedAmount(3)],
          [itemIdB, createRentedAmount(4)],
        ],
      }),
    );

    const { error } = await rentalService().updateRental(rentalId, {
      dateReturn: '2025-01-01',
      depositReturned: true,
      gear: [
        { id: itemIdA, returned_amount: 1 },
        { id: itemIdB, returned_amount: 2 },
      ],
      topos: [],
      comments: undefined,
    });
    expect(error).toBeUndefined();

    const rental = await rentalService().getRental(rentalId);
    const itemARow = rental.RentedItems.find(
      (item) => item.RentalItems.id === itemIdA,
    );
    const itemBRow = rental.RentedItems.find(
      (item) => item.RentalItems.id === itemIdB,
    );
    expect(itemARow?.rented_amount).toBe(3);
    expect(itemARow?.returned_amount).toBe(1);
    expect(itemBRow?.rented_amount).toBe(4);
    expect(itemBRow?.returned_amount).toBe(2);
  },
);
