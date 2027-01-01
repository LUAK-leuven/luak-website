import type { SupabaseClient } from '@supabase/supabase-js';
import { expect } from 'vitest';

import { mapInventoryItemEvent } from '#shared/adapter-supabase/inventory/repository';
import { createGearItemId } from '#shared/api/rest/gear';
import {
  createItemLostAmount,
  type InventoryItemEvent,
} from '#shared/api/rest/inventory';
import type { RentalId } from '#shared/api/rest/rental/rental';
import { createRentedAmount } from '#shared/api/rest/rental/rentedItem/RentedAmount';
import type { InventoryItemId } from '#shared/domain/inventory/InventoryItem';
import type { Database } from '#shared/types/database.types';
import { aRentalInput } from '#test/builders/rental';
import { integrationTest } from '#test/vitest/fixtures';
import {
  rentalDetailsFromDb,
  type RentalService,
} from '~/services/rentalService';

const rentalDetails = async (
  rentalService: RentalService,
  rentalId: RentalId,
) => rentalDetailsFromDb(await rentalService.getRental(rentalId));

integrationTest.describe('marking gear as lost', () => {
  integrationTest(
    'records the lost amount on the rental and the inventory item',
    async ({
      services: {
        userTestService,
        testDao,
        prodServices: { inventoryRepo },
        app: { gearService, rentalService },
        supabase,
      },
    }) => {
      // Seeded gear item 'BD C4 .5' with one inventory item
      const gearItemId = createGearItemId(
        '6777b0e7-1b72-4572-821c-f0d7e7ed898c',
      );
      const boardMemberId = await userTestService().getUserId('boardMember');
      const memberId = await userTestService().getUserId('unpaidMembership');
      const rentalId = await testDao().addRental(
        aRentalInput({
          boardMemberId,
          memberId,
          rentedItems: [[gearItemId, createRentedAmount(2)]],
        }),
      );
      const inventoryItemId = (
        await inventoryRepo().getInventoryDetails(gearItemId)
      )[0]?.id;
      if (inventoryItemId === undefined)
        throw new Error('Seeded gear item has no inventory item');
      const eventsBefore = await getInventoryItemEvents(
        supabase(),
        inventoryItemId,
      );

      const { error } = await gearService().markAsLost({
        rentalItemId: gearItemId,
        rentalId: rentalId,
        inventoryItemId: inventoryItemId,
        lostAmount: 1,
      });

      expect(error).toBeNull();
      const rental = await rentalDetails(rentalService(), rentalId);
      expect(
        rental.gear.find((item) => item.id === gearItemId)?.lostAmount,
      ).toBe(1);
      const eventsAfter = await getInventoryItemEvents(
        supabase(),
        inventoryItemId,
      );
      expect(eventsAfter).toHaveLength(eventsBefore.length + 1);
      expect(eventsAfter).toContainEqual(
        expect.objectContaining({
          eventName: 'ItemLostEvent',
          lostAmount: createItemLostAmount(1),
        }),
      );
    },
  );
});

integrationTest.describe('marking a topo as lost', () => {
  integrationTest(
    'records the lost amount on the rental and the topo inventory item',
    async ({
      services: {
        userTestService,
        testDao,
        supabase,
        app: { gearService, rentalService },
      },
    }) => {
      const { topoId, rentalItemId } = await testDao().addTopo();
      const boardMemberId = await userTestService().getUserId('boardMember');
      const memberId = await userTestService().getUserId('unpaidMembership');
      const rentalId = await testDao().addRental(
        aRentalInput({
          boardMemberId,
          memberId,
          rentedItems: [[rentalItemId, createRentedAmount(1)]],
        }),
      );

      const { error } = await gearService().markAsLost({
        rentalItemId: rentalItemId,
        inventoryItemId: topoId,
        rentalId: rentalId,
        lostAmount: 1,
      });

      expect(error).toBeNull();
      const rental = await rentalDetails(rentalService(), rentalId);

      expect(
        rental.topos.find((item) => item.id === rentalItemId)?.lostAmount,
      ).toBe(1);
      const events = await getInventoryItemEvents(supabase(), topoId);
      expect(events).toEqual([
        expect.objectContaining({
          eventName: 'ItemLostEvent',
          lostAmount: createItemLostAmount(1),
        }),
      ]);
    },
  );
});

const getInventoryItemEvents = async (
  supabase: SupabaseClient<Database>,
  inventoryItemId: InventoryItemId,
): Promise<InventoryItemEvent[]> => {
  const { data } = await supabase
    .from('InventoryItemEvents')
    .select('*')
    .eq('item_id', inventoryItemId)
    .throwOnError();
  return data.map(mapInventoryItemEvent);
};
