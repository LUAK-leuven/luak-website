import type { SupabaseClient } from '@supabase/supabase-js';

import * as InventoryTable from '#shared/adapter-supabase/inventory/InventoryTable';
import {
  createDetails,
  createGearInventoryId,
  createGearItemId,
  createLifeSpanInYears,
  createProductionDate,
  createPurchaseDate,
  type GearInventoryId,
  type GearItemId,
  type GearRetirementInfo,
  type LifeSpanInYears,
  type UnsavedGearItem,
  unsavedGearItemSchema,
} from '#shared/api/rest/gear';
import {
  createInitialAmount,
  createOccurredOn,
  type InventoryItemEvent,
  itemEventSchema,
  type TotalAmount,
} from '#shared/api/rest/inventory';
import { createDepositFee } from '#shared/api/rest/rental';
import {
  createRentalItemName,
  type RentalItemName,
} from '#shared/api/rest/rental/rentalItem';
import { calculateRetirementDate } from '#shared/domain/inventory/gear';
import {
  foldInventoryItemEvents,
  type GearInventoryRecord,
  type GearItemRecord,
  type InventoryItemId,
} from '#shared/domain/inventory/InventoryItem';
import type { InventoryRepository } from '#shared/domain/inventory/repository';
import type { Database } from '#shared/types/database.types';

export class SupabaseInventoryRepository implements InventoryRepository {
  constructor(private readonly supabaseClient: SupabaseClient<Database>) {}

  async getInventoryDetails(id: GearItemId): Promise<GearInventoryRecord[]> {
    const { data } = await this.supabaseClient
      .from(InventoryTable.table)
      .select(
        `
          ${InventoryTable.id},
          GearInventory(production_date, purchase_date, details, lifespan),
          ${InventoryTable.amount}, ${InventoryTable.events}
        `,
      )
      .eq('rental_item_id', id)
      .throwOnError();

    return data.map(mapGearInventoryRecord);
  }

  async getGearItem(id: GearItemId): Promise<GearItemRecord> {
    const { data } = await this.supabaseClient
      .from('RentalItems')
      .select('id, name, deposit_fee')
      .eq('id', id)
      .single()
      .throwOnError();
    return mapGearItem(data);
  }

  // TODO only used for tests
  async getInventoryItemEvents(
    inventoryItemId: InventoryItemId,
  ): Promise<InventoryItemEvent[]> {
    const { data } = await this.supabaseClient
      .from('InventoryItemEvents')
      .select('*')
      .eq('item_id', inventoryItemId)
      .throwOnError();
    return data.map(mapInventoryItemEvent);
  }

  async getRetirements(): Promise<GearRetirementInfo[]> {
    const { data } = await this.supabaseClient
      .from('GearInventory')
      .select(
        `
          id, production_date, purchase_date, lifespan,
          ${InventoryTable.table}!inner (
            RentalItems!inner(name),
            ${InventoryTable.events},
            ${InventoryTable.amount}
          )
        `,
      )
      .neq('lifespan', 0)
      .throwOnError();

    return data.map(mapGearRetirementInfo).filter((it) => it.amount !== 0);
  }

  async create(item: UnsavedGearItem): Promise<GearInventoryId> {
    const validatedItem = unsavedGearItemSchema.safeParse(item);
    if (!validatedItem.success)
      throw new Error('Invalid gear item', { cause: validatedItem.error });

    const { data } = await this.supabaseClient
      .rpc('create_gear_item', {
        p_rental_item_id: item.rentalItemId,
        p_details: item.details,
        p_purchase_date: item.purchaseDate,
        // @ts-expect-error: type generation doesn't work for nullable function types
        p_production_date: item.productionDate ?? null,
        p_amount: item.amount,
        p_lifespan_in_years: lifeSpanToDb(item.lifeSpan),
      })
      .throwOnError();

    return createGearInventoryId(data);
  }
}

const mapGearInventoryRecord = (
  item: {
    id: string;
    GearInventory: {
      production_date: string | null;
      purchase_date: string | null;
      details: string;
      lifespan: number;
    } | null;
  } & InventoryTable.InventoryEntity,
): GearInventoryRecord => {
  if (item.GearInventory === null)
    throw new Error('Inventory item is not linked to GearInventory item');
  return {
    id: createGearInventoryId(item.id),
    productionDate: mapOptional(
      item.GearInventory.production_date,
      createProductionDate,
    ),
    purchaseDate: mapOptional(
      item.GearInventory.purchase_date,
      createPurchaseDate,
    ),
    initialAmount: createInitialAmount(item.amount),
    amount: mapInventoryAmount(item),
    details: createDetails(item.GearInventory.details),
    events: item.InventoryItemEvents.map(mapInventoryItemEvent),
    lifespan: mapLifeSpan(item.GearInventory.lifespan),
  };
};

const mapOptional = <T, V>(
  value: V | null,
  create: (value: V) => T,
): T | undefined => (value === null ? undefined : create(value));

export const mapInventoryItemEvent = (item: {
  occured_on: string;
  event: unknown;
}): InventoryItemEvent => ({
  occurredOn: createOccurredOn(item.occured_on),
  ...itemEventSchema.parse(item.event),
});

export const mapGearItem = (item: {
  id: string;
  name: string;
  deposit_fee: number;
}): GearItemRecord => ({
  id: createGearItemId(item.id),
  name: createRentalItemName(item.name),
  depositFee: createDepositFee(item.deposit_fee),
});

const mapLifeSpan = (lifespan: number): LifeSpanInYears =>
  createLifeSpanInYears(lifespan === 0 ? 'infinite' : lifespan);

const mapGearRetirementInfo = (item: {
  id: string;
  production_date: string | null;
  purchase_date: string | null;
  lifespan: number;
  Inventory: {
    RentalItems: {
      name: string;
    };
  } & InventoryTable.InventoryEntity;
}): GearRetirementInfo => {
  const totalAmount = mapInventoryAmount(item.Inventory);

  const productionDate = mapOptional(
    item.production_date,
    createProductionDate,
  );
  const purchaseDate = mapOptional(item.purchase_date, createPurchaseDate);
  const lifeSpan = mapLifeSpan(item.lifespan);

  return {
    id: createGearInventoryId(item.id),
    amount: totalAmount,
    name: _mapRentalItemName(item),
    retirementDate: calculateRetirementDate({
      purchaseDate,
      productionDate,
      lifeSpan,
    }),
  };
};

const _mapRentalItemName = (rentalItem: {
  Inventory: { RentalItems: { name: string } };
}): RentalItemName => {
  return createRentalItemName(rentalItem.Inventory.RentalItems.name);
};

const lifeSpanToDb = (lifespan: LifeSpanInYears): number => {
  return lifespan === 'infinite' ? 0 : lifespan;
};

export const mapInventoryAmount = (
  inventoryItem: InventoryTable.InventoryEntity,
): TotalAmount => {
  const initialAmount = createInitialAmount(inventoryItem.amount);
  return foldInventoryItemEvents(
    createInitialAmount(initialAmount),
    inventoryItem.InventoryItemEvents.map(({ event }) =>
      itemEventSchema.parse(event),
    ),
  );
};
