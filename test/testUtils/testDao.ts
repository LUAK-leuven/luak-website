import type { SupabaseClient } from '@supabase/supabase-js';
import dayjs, { type Dayjs } from 'dayjs';

import type { ItemEvent } from '#shared/api/rest/inventory';
import { createMemberId } from '#shared/api/rest/rental/MemberId';
import type { RentalId } from '#shared/api/rest/rental/rental';
import type { RentalItemId } from '#shared/api/rest/rentalItem';
import {
  createTitle,
  type NewTopoWithNewRentalItem,
  type TopoId,
} from '#shared/api/rest/topo';
import type { InventoryItemId } from '#shared/domain/inventory/InventoryItem';
import type { RentedItem } from '#shared/domain/rental/RentedItem';
import type { RentalRepository } from '#shared/domain/rental/repository';
import type { TopoRepository } from '#shared/domain/topo/repository';
import type { Database } from '#shared/types/database.types';
import { repeat } from '#shared/utils/utils';
import { anActiveRental } from '#test/builders/rental';
import { aNewTopoWithNewRentalItem } from '#test/builders/topo';
import type { TestUserService } from '#test/TestUserService';

export class TestDao {
  constructor(
    private readonly supabase: SupabaseClient<Database>,
    private readonly rentalRepository: RentalRepository,
    private readonly topoRepository: TopoRepository,
    private readonly testUserService: TestUserService,
  ) {}

  readonly addRentalWith = async (...items: RentedItem[]) => {
    const boardMemberId = await this.testUserService.getUserId('boardMember');
    const memberId = await this.testUserService.getUserId('unpaidMembership');

    return await this.rentalRepository.save(
      anActiveRental({
        memberId: createMemberId(memberId),
        boardMemberId,
        rentedItems: [...items],
      }),
    );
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

  readonly addTopo = async (
    args: Partial<NewTopoWithNewRentalItem & { amount: number }> = {},
  ): Promise<{ topoId: TopoId; rentalItemId: RentalItemId }> => {
    const amount = args.amount ?? 1;
    if (amount <= 0) throw new Error(`Invalid amount: ${amount.toFixed()}`);

    const defaultTopo = aNewTopoWithNewRentalItem({
      title: createTitle(`Test topo - ${dayjs().toISOString()}`),
    });

    const { topoId, rentalItemId } =
      await this.topoRepository.createWithNewRentalItem({
        ...defaultTopo,
        ...args,
      });

    await repeat((args.amount ?? 1) - 1, async () => {
      await this.topoRepository.createForExistingRentalItem({
        ...defaultTopo,
        ...args,
        rentalItemId,
      });
    });

    return { topoId, rentalItemId };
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
