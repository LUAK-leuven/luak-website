import type { SupabaseClient } from '@supabase/supabase-js';
import { expect } from 'vitest';

import { SupabaseRentalItemRepository } from '#shared/adapter-supabase/rental/RentalItemRepository';
import * as RentalItemTable from '#shared/adapter-supabase/rental/RentalItemTable';
import { createRentedAmount } from '#shared/api/rest/rental/rentedItem/RentedAmount';
import { type RentalItemId, RentalItemType } from '#shared/api/rest/rentalItem';
import type { Database } from '#shared/types/database.types';
import { aRentalInput } from '#test/builders/rental';
import { anUnsavedRentalItem } from '#test/builders/RentalItem';
import { integrationTest } from '#test/vitest/fixtures';

integrationTest.describe('getAllRentalTopoItems', () => {
  integrationTest(
    'availability is the total amount minus the outstanding amount',
    async ({ services: { supabase, userTestService, testDao } }) => {
      const { rentalItemId } = await testDao().addTopo({ amount: 5 });
      const boardMemberId = await userTestService().getUserId('boardMember');
      const memberId = await userTestService().getUserId('unpaidMembership');

      const rentalId = await testDao().addRental(
        aRentalInput({
          boardMemberId,
          memberId,
          rentedItems: [[rentalItemId, createRentedAmount(3)]],
        }),
      );
      await testDao().setRentedItemAmounts({
        rentalId,
        rentalItemId,
        returnedAmount: 1,
        lostAmount: 1,
      });

      const items = await new SupabaseRentalItemRepository(
        supabase(),
      ).getAllRentalTopoItems();

      const item = items.find((topo) => topo.id === rentalItemId);
      expect(item?.totalAmount).toBe(5);
      expect(item?.availableAmount).toBe(4);
    },
  );
});

integrationTest(
  'create - can create a new RentalItem',
  async ({
    services: {
      prodServices: { rentalItemRepo },
      supabase,
    },
  }) => {
    const rentalItem = anUnsavedRentalItem({
      name: 'A new RentalItem',
      depositFee: 100,
      type: RentalItemType.gear,
    });

    const id = await rentalItemRepo().create(rentalItem);

    const rentalItemFromDb = await getRentalItem(supabase(), id);
    expect(rentalItemFromDb).toBeDefined();
    expect(rentalItemFromDb.name).toBe(rentalItem.name);
    expect(rentalItemFromDb.deposit_fee).toBe(rentalItem.depositFee);
    expect(rentalItemFromDb.item_type).toBe(rentalItem.type);
  },
);

const getRentalItem = async (
  supabase: SupabaseClient<Database>,
  rentalItemId: RentalItemId,
) => {
  const { data } = await supabase
    .from(RentalItemTable.table)
    .select('*')
    .eq(RentalItemTable.id, rentalItemId)
    .single()
    .throwOnError();
  return data;
};
