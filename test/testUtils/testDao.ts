import type { SupabaseClient } from '@supabase/supabase-js';
import dayjs, { type Dayjs } from 'dayjs';

import type { ItemEvent } from '#shared/api/rest/inventory';
import { createDepositFee, type RentalId } from '#shared/api/rest/rental';
import {
  createRentalItemName,
  type RentalItemId,
  RentalItemType,
} from '#shared/api/rest/rental/rentalItem';
import type { TopoId, UnsavedTopo } from '#shared/api/rest/topo';
import type { InventoryItemId } from '#shared/domain/inventory/InventoryItem';
import type { RentalItemRepository } from '#shared/domain/rental/rentalItem';
import type { TopoRepository } from '#shared/domain/topo/repository';
import type { Database } from '#shared/types/database.types';
import type { UnsavedRental } from '#shared/types/rental';
import { repeat } from '#shared/utils/utils';
import { anUnsavedTopo } from '#test/builders/topo';
import type { RentalService } from '~/services/rentalService';

export class TestDao {
  constructor(
    private readonly supabase: SupabaseClient<Database>,
    private readonly rentalService: RentalService,
    private readonly topoRepository: TopoRepository,
    private readonly rentalItemRepository: RentalItemRepository,
  ) {}

  readonly addRental = async (rental: UnsavedRental): Promise<RentalId> => {
    const result = await this.rentalService.saveRental(rental);
    if (result.error) throw new Error(result.error);
    if (!result.id) throw new Error('Failed to create test rental');
    return result.id;
  };

  readonly setRentedItemAmounts = async (args: {
    rentalId: RentalId;
    rentalItemId: RentalItemId;
    returnedAmount: number;
    lostAmount: number;
  }) => {
    await this.supabase
      .from('RentedItems')
      .update({
        returned_amount: args.returnedAmount,
        lost_amount: args.lostAmount,
      })
      .eq('rental_id', args.rentalId)
      .eq('rental_item_id', args.rentalItemId)
      .throwOnError();
  };

  readonly addInventoryItemEvent = async (args: {
    itemId: InventoryItemId;
    event: ItemEvent;
  }) => {
    await this.supabase.from('InventoryItemEvents').insert({
      item_id: args.itemId,
      event: args.event,
    });
  };

  // TODO LUAK-44: insert topos atomically with rental items
  readonly addTopo = async (
    args: Partial<Omit<UnsavedTopo, 'rentalItemId'> & { amount: number }> = {},
  ): Promise<{ topoId: TopoId; rentalItemId: RentalItemId }> => {
    const amount = args.amount ?? 1;
    if (amount <= 0) throw new Error(`Invalid amount: ${amount.toFixed()}`);

    const rentalItemId = await this.rentalItemRepository.create({
      name: createRentalItemName(`Test topo - ${dayjs().toISOString()}`),
      depositFee: createDepositFee(0),
      type: RentalItemType.topo,
    });

    const defaultTopo = anUnsavedTopo({
      rentalItemId,
    });

    let topoId: TopoId | undefined;
    await repeat(args.amount ?? 1, async () => {
      topoId = await this.topoRepository.create({
        ...defaultTopo,
        ...args,
        rentalItemId,
      });
    });

    return { topoId: topoId!, rentalItemId };
  };

  readonly cleanupGeneratedData = async (after: Dayjs) => {
    await this.cleanInventoryEvents(after);
    await this.cleanRentals(after);
    await this.cleanInventory(after);
    await this.cleanRentalItems(after);
  };

  private readonly cleanInventoryEvents = async (after: Dayjs) => {
    await this.supabase
      .from('InventoryItemEvents')
      .delete()
      .gte('occured_on', after.toISOString())
      .throwOnError();
  };

  private readonly cleanRentals = async (after: Dayjs) => {
    await this.supabase
      .from('Rentals')
      .delete()
      .gte('created_at', after.toISOString())
      .throwOnError();
  };

  private readonly cleanInventory = async (after: Dayjs) => {
    await this.supabase
      .from('Inventory')
      .delete()
      .gte('created_at', after.toISOString())
      .throwOnError();
  };

  private readonly cleanRentalItems = async (after: Dayjs) => {
    await this.supabase
      .from('RentalItems')
      .delete()
      .gte('created_at', after.toISOString())
      .throwOnError();
  };
}
