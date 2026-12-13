import { expect } from 'vitest';

import { findBy } from '#shared/utils/utils';
import { anUnsavedGearItem } from '#test/builders/gear';
import { aRandomRentalItemId } from '#test/builders/rental';
import { anUnsavedRentalItem } from '#test/builders/RentalItem';
import { integrationTest } from '#test/vitest/fixtures';

integrationTest.for([
  {
    details: '',
    productionDate: undefined,
    purchaseDate: '2021-01-01',
    amount: 1,
    lifeSpanInYears: 5,
  },
  {
    details: 'The color is red',
    productionDate: '2020-05-01',
    purchaseDate: '2021-01-01',
    amount: 3,
    lifeSpanInYears: 5,
  },
  {
    details: '',
    productionDate: undefined,
    purchaseDate: '2021-01-01',
    amount: 1,
    lifeSpanInYears: 'infinite',
  },
] as const)(
  'create - inserts a new record in Inventory and Topos tables',
  async (
    { details, productionDate, purchaseDate, amount, lifeSpanInYears },
    {
      services: {
        prodServices: { rentalItemRepo, inventoryRepo },
      },
    },
  ) => {
    const rentalItemId = await rentalItemRepo().create(anUnsavedRentalItem());

    const gearItemId = await inventoryRepo().create(
      anUnsavedGearItem({
        rentalItemId,
        details,
        purchaseDate,
        productionDate,
        amount,
        lifeSpanInYears,
      }),
    );

    const gearItems = await inventoryRepo().getInventoryDetails(rentalItemId);

    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    const gearItem = findBy(gearItems, 'id', gearItemId)!;
    expect(gearItem).toBeDefined();
    expect(gearItem.details).toBe(details);
    expect(gearItem.productionDate).toBe(productionDate);
    expect(gearItem.purchaseDate).toBe(purchaseDate);
  },
);

integrationTest(
  'create - throws when no rental item with the given rentalItemId exists',
  async ({
    services: {
      prodServices: { inventoryRepo },
    },
  }) => {
    const create = async () =>
      await inventoryRepo().create(
        anUnsavedGearItem({
          rentalItemId: aRandomRentalItemId(),
        }),
      );

    await expect(create).rejects.toThrow(
      'insert or update on table "Inventory" violates foreign key constraint "Inventory_rental_item_id_fkey"',
    );
  },
);
