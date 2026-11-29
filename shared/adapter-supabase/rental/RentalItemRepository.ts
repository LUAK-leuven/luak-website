import type { SupabaseClient } from '@supabase/supabase-js';

import * as InventoryTable from '#shared/adapter-supabase/inventory/InventoryTable';
import { mapInventoryAmount } from '#shared/adapter-supabase/inventory/repository';
import { outstandingAmountOf } from '#shared/adapter-supabase/rental/outstandingAmount';
import * as RentalItemTable from '#shared/adapter-supabase/rental/RentalItemTable';
import * as RentedItemsTable from '#shared/adapter-supabase/rental/RentedItemsTable';
import {
  createInitialAmount,
  type InitialAmount,
  type TotalAmount,
} from '#shared/api/rest/inventory';
import { createDepositFee } from '#shared/api/rest/rental';
import {
  createAvailableAmount,
  type RentalItemWithAvailability,
} from '#shared/api/rest/rental/availability';
import {
  createRentalItemId,
  createRentalItemName,
  createTotalAmount,
  type RentalItemId,
  type UnsavedRentalItem,
} from '#shared/api/rest/rental/rentalItem';
import type { RentalItemRepository } from '#shared/domain/rental/rentalItem';
import type { Database, Json } from '#shared/types/database.types';
import { sum } from '#shared/utils/utils';

export class SupabaseRentalItemRepository implements RentalItemRepository {
  constructor(private readonly supabaseClient: SupabaseClient<Database>) {}

  async getAllRentalGearItems(): Promise<RentalItemWithAvailability[]> {
    const { data } = await this.supabaseClient
      .from(RentalItemTable.table)
      .select(
        `
          ${RentalItemTable.id},
          ${RentalItemTable.name},
          ${RentalItemTable.depositFee},
          ${InventoryTable.table}(id, GearInventory(amount), ${InventoryTable.events}),
          ${RentedItemsTable.availability}
        `,
      )
      .eq(RentalItemTable.type, 'gear')
      .order(RentalItemTable.name)
      .throwOnError();

    return data.map(mapRentalItemWithAvailability);
  }

  async getAllRentalTopoItems(): Promise<RentalItemWithAvailability[]> {
    const { data } = await this.supabaseClient
      .from(RentalItemTable.table)
      .select(
        `
          ${RentalItemTable.id},
          ${RentalItemTable.name},
          ${RentalItemTable.depositFee},
          ${InventoryTable.table}(Topos(amount), ${InventoryTable.events}),
          ${RentedItemsTable.availability}
        `,
      )
      .eq(RentalItemTable.type, 'topo')
      .order(RentalItemTable.name)
      .throwOnError();

    return data.map(mapRentalItemWithAvailability);
  }

  async create(rentalItem: UnsavedRentalItem): Promise<RentalItemId> {
    const { data } = await this.supabaseClient
      .from(RentalItemTable.table)
      .insert({
        [RentalItemTable.name]: rentalItem.name,
        [RentalItemTable.depositFee]: rentalItem.depositFee,
        [RentalItemTable.type]: rentalItem.type,
      })
      .select(RentalItemTable.id)
      .single()
      .throwOnError();

    return createRentalItemId(data.id);
  }
}

const mapRentalItemWithAvailability = (item: {
  id: string;
  name: string;
  deposit_fee: number;
  Inventory: {
    Topos?: { amount: number } | null;
    GearInventory?: { amount: number } | null;
    InventoryItemEvents: { event: NonNullable<Json> }[];
  }[];
  RentedItems: {
    rented_amount: number;
    returned_amount: number;
    lost_amount: number;
  }[];
}): RentalItemWithAvailability => {
  const totalAmount = sum(item.Inventory.map(_mapInventoryAmount));
  const outstandingAmount = sum(item.RentedItems.map(outstandingAmountOf));
  return {
    id: createRentalItemId(item.id),
    name: createRentalItemName(item.name),
    depositFee: createDepositFee(item.deposit_fee),
    availableAmount: createAvailableAmount(totalAmount - outstandingAmount),
    totalAmount: createTotalAmount(totalAmount),
  };
};

const _mapInventoryAmount = (inventoryItem: {
  Topos?: { amount: number } | null;
  GearInventory?: { amount: number } | null;
  InventoryItemEvents: { event: NonNullable<Json> }[];
}): TotalAmount => {
  const initialAmount = getInitialAmount(inventoryItem);
  return mapInventoryAmount({ initialAmount, inventoryItem: inventoryItem });
};

const getInitialAmount = (inventoryItem: {
  Topos?: { amount: number } | null;
  GearInventory?: { amount: number } | null;
}): InitialAmount => {
  const initialAmount =
    inventoryItem.Topos?.amount ?? inventoryItem.GearInventory?.amount;
  if (initialAmount === undefined) {
    throw new Error(
      'Inventory item is not linked to any topo or gear inventory',
    );
  }
  return createInitialAmount(initialAmount);
};
