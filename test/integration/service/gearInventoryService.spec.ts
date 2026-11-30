import type { SupabaseClient } from '@supabase/supabase-js';
import { expect } from 'vitest';

import {
  createLifeSpanInYears,
  createProductionDate,
  createPurchaseDate,
  LifeSpanInYears,
  type ProductionDate,
  type PurchaseDate,
} from '#shared/api/rest/gear';
import {
  createInitialAmount,
  createTotalAmount,
  type InitialAmount,
} from '#shared/api/rest/inventory';
import {
  createRentalItemName,
  type RentalItemId,
  type RentalItemName,
} from '#shared/api/rest/rental/rentalItem';
import type { InventoryItemId } from '#shared/domain/inventory/InventoryItem';
import type { Database } from '#shared/types/database.types';
import { findBy } from '#shared/utils/utils';
import { aRandomGearInventoryId } from '#test/builders/ids';
import { aRandomRentalItemId } from '#test/builders/rental';
import { integrationTest } from '#test/vitest/fixtures';

integrationTest(
  'getRetirements - returns a list of inventory items with their retirement date',
  async ({
    services: {
      prodServices: { inventoryRepo },
      supabase,
    },
  }) => {
    await withTestGear(
      supabase(),
      [
        aTestGearItem({
          name: 'Quickdraw',
          inventory: [
            {
              amount: 1,
              lifeSpan: 5,
              purchaseDate: '2023-01-01',
              productionDate: '2022-01-01',
            },
            {
              amount: 2,
              lifeSpan: 5,
              purchaseDate: '2018-01-01',
              productionDate: undefined,
            },
          ],
        }),
        aTestGearItem({
          name: 'Item with missing dates',
          inventory: [
            {
              amount: 1,
              lifeSpan: 4,
              purchaseDate: undefined,
              productionDate: undefined,
            },
          ],
        }),
      ],
      async () => {
        const retirements = await inventoryRepo().getRetirements();

        expect(retirements).toContainEqual(
          expect.objectContaining({
            name: createRentalItemName('Quickdraw'),
            amount: createTotalAmount(1),
            retirementDate: '2028-01-01',
          }),
        );
        expect(retirements).toContainEqual(
          expect.objectContaining({
            name: createRentalItemName('Quickdraw'),
            amount: createTotalAmount(2),
            retirementDate: '2023-01-01',
          }),
        );
        expect(retirements).toContainEqual(
          expect.objectContaining({
            name: createRentalItemName('Item with missing dates'),
            amount: createTotalAmount(1),
            retirementDate: 'missing info',
          }),
        );
      },
    );
  },
);

integrationTest(
  'getRetirements - does not include archived items',
  async ({
    services: {
      prodServices: { inventoryRepo },
      supabase,
    },
  }) => {
    const id1 = aRandomGearInventoryId();
    const id2 = aRandomGearInventoryId();
    await withTestGear(
      supabase(),
      [
        aTestGearItem({
          id: aRandomRentalItemId(),
          name: 'Quickdraw',
          inventory: [
            {
              id: id1,
              amount: 0,
              lifeSpan: 5,
              purchaseDate: '2023-01-01',
              productionDate: '2022-01-01',
            },
            {
              id: id2,
              amount: 2,
              lifeSpan: 5,
              purchaseDate: '2018-01-01',
              productionDate: undefined,
            },
          ],
        }),
      ],
      async () => {
        const retirements = await inventoryRepo().getRetirements();

        const item1 = findBy(retirements, 'id', id1);
        const item2 = findBy(retirements, 'id', id2);

        expect(item1).toBeUndefined();
        expect(item2).toBeDefined();
        expect(item2?.amount).toBe(2);
      },
    );
  },
);

integrationTest(
  'getRetirements - does not include items with infinite lifespan',
  async ({
    services: {
      prodServices: { inventoryRepo },
      supabase,
    },
  }) => {
    const id1 = aRandomGearInventoryId();
    const id2 = aRandomGearInventoryId();
    await withTestGear(
      supabase(),
      [
        aTestGearItem({
          id: aRandomRentalItemId(),
          name: 'Quickdraw',
          inventory: [
            {
              id: id1,
              amount: 1,
              lifeSpan: 5,
              purchaseDate: '2023-01-01',
              productionDate: '2022-01-01',
            },
            {
              id: id2,
              amount: 2,
              lifeSpan: LifeSpanInYears.Infinite,
              purchaseDate: '2018-01-01',
              productionDate: undefined,
            },
          ],
        }),
      ],
      async () => {
        const retirements = await inventoryRepo().getRetirements();

        const item1 = findBy(retirements, 'id', id1);
        const item2 = findBy(retirements, 'id', id2);

        expect(item1).toBeDefined();
        expect(item1?.amount).toBe(1);
        expect(item2).toBeUndefined();
      },
    );
  },
);

const aTestGearItem = (item: {
  id?: RentalItemId;
  name: string;
  inventory: {
    id?: InventoryItemId;
    amount: number;
    lifeSpan: number | typeof LifeSpanInYears.Infinite;
    purchaseDate: string | undefined;
    productionDate: string | undefined;
  }[];
}): TestGearItem => ({
  id: item.id,
  name: createRentalItemName(item.name),
  inventory: item.inventory.map((i) => ({
    id: i.id,
    amount: createInitialAmount(i.amount),
    lifeSpan: createLifeSpanInYears(i.lifeSpan),
    purchaseDate:
      i.purchaseDate === undefined ? null : createPurchaseDate(i.purchaseDate),
    productionDate:
      i.productionDate === undefined
        ? null
        : createProductionDate(i.productionDate),
  })),
});

type TestGearItem = {
  id: RentalItemId | undefined;
  name: RentalItemName;
  inventory: {
    id: InventoryItemId | undefined;
    amount: InitialAmount;
    lifeSpan: LifeSpanInYears;
    purchaseDate: PurchaseDate | null;
    productionDate: ProductionDate | null;
  }[];
};

const withTestGear = async (
  supabase: SupabaseClient<Database>,
  items: TestGearItem[],
  block: () => Promise<void>,
) => {
  const { rentalItemIds, inventoryIds } = await insertTestGear(
    supabase,
    ...items,
  );

  try {
    await block();
  } finally {
    await supabase.from('GearInventory').delete().in('id', inventoryIds);
    await supabase.from('Inventory').delete().in('id', inventoryIds);

    await supabase.from('RentalItems').delete().in('id', rentalItemIds);
  }
};

const insertTestGear = async (
  supabase: SupabaseClient<Database>,
  ...items: TestGearItem[]
) => {
  const rentalItemIds = [];
  const inventoryIds = [];

  for (const item of items) {
    const { rentalItemId, inventoryIds: _inventoryIds } = await insertTestItem(
      supabase,
      item,
    );
    rentalItemIds.push(rentalItemId);
    inventoryIds.push(..._inventoryIds);
  }

  return { rentalItemIds, inventoryIds };
};

const insertTestItem = async (
  supabase: SupabaseClient<Database>,
  item: TestGearItem,
) => {
  const {
    data: { id: rentalItemId },
  } = await supabase
    .from('RentalItems')
    // @ts-expect-error again typescript's exact optional check being to strict for external libraries
    .insert({
      id: item.id,
      item_type: 'gear',
      name: item.name,
      deposit_fee: 0,
    })
    .select('id')
    .single()
    .throwOnError();

  const inventoryIds = [];
  for (const inventoryItem of item.inventory) {
    const {
      data: { id: inventoryId },
    } = await supabase
      .from('Inventory')
      // @ts-expect-error again typescript's exact optional check being to strict for external libraries
      .insert({
        id: inventoryItem.id,
        rental_item_id: rentalItemId,
        amount: inventoryItem.amount,
      })
      .select('id')
      .single()
      .throwOnError();

    inventoryIds.push(inventoryId);

    await supabase.from('GearInventory').insert({
      id: inventoryId,
      lifespan:
        inventoryItem.lifeSpan === 'infinite' ? 0 : inventoryItem.lifeSpan,
      purchase_date: inventoryItem.purchaseDate,
      production_date: inventoryItem.productionDate,
    });
  }
  return { rentalItemId, inventoryIds };
};
