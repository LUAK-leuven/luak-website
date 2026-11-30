import type { SupabaseClient } from '@supabase/supabase-js';

import * as Inventory from '#shared/adapter-supabase/inventory/InventoryTable';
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
  type InitialAmount,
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
import type { Database, Json } from '#shared/types/database.types';
import { groupBy } from '#shared/utils/utils';

export class SupabaseInventoryRepository implements InventoryRepository {
  constructor(private readonly supabaseClient: SupabaseClient<Database>) {}

  async getInventoryDetails(id: GearItemId): Promise<GearInventoryRecord[]> {
    const { data } = await this.supabaseClient
      .from('Inventory')
      .select(
        'GearInventory(id, production_date, purchase_date, amount, details, lifespan)',
      )
      .eq('rental_item_id', id)
      .throwOnError();

    const events = groupBy(
      await this.getAllGearInventoryItemEvents(),
      (event) => event.gearInventoryId,
    );

    return data.map((item) => {
      if (item.GearInventory === null)
        throw new Error('Inventory item is not linked to GearInventory item');
      const id = createGearInventoryId(item.GearInventory.id);
      const itemEvents = events[id] ?? [];
      return mapGearInventoryRecord(item.GearInventory, itemEvents);
    });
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

  async getAllGearInventoryItemEvents() {
    const { data } = await this.supabaseClient
      .from('InventoryItemEvents')
      .select('item_id, occured_on, event, Inventory(GearInventory(id))')
      .not('Inventory.GearInventory.id', 'is', null)
      .throwOnError();
    return data.map((item) => ({
      gearInventoryId: createGearInventoryId(item.item_id),
      ...mapInventoryItemEvent(item),
    }));
  }

  async getRetirements(): Promise<GearRetirementInfo[]> {
    const { data } = await this.supabaseClient
      .from('GearInventory')
      .select(
        `
          id, production_date, purchase_date, amount, lifespan,
          ${Inventory.table}!inner (
            RentalItems!inner(name),
            ${Inventory.events}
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
    production_date: string | null;
    purchase_date: string | null;
    amount: number;
    details: string;
    lifespan: number;
  },
  itemEvents: InventoryItemEvent[],
): GearInventoryRecord => {
  const initialAmount = createInitialAmount(item.amount);
  return {
    id: createGearInventoryId(item.id),
    productionDate: mapOptional(item.production_date, createProductionDate),
    purchaseDate: mapOptional(item.purchase_date, createPurchaseDate),
    initialAmount,
    amount: foldInventoryItemEvents(initialAmount, itemEvents),
    details: createDetails(item.details),
    events: itemEvents,
    lifespan: mapLifeSpan(item.lifespan),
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
  amount: number;
  lifespan: number;
  Inventory: {
    RentalItems: {
      name: string;
    };
    InventoryItemEvents: {
      event: NonNullable<Json>;
    }[];
  };
}): GearRetirementInfo => {
  const totalAmount = mapInventoryAmount({
    initialAmount: createInitialAmount(item.amount),
    inventoryItem: item.Inventory,
  });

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

export const mapInventoryAmount = (args: {
  initialAmount: InitialAmount;
  inventoryItem: {
    InventoryItemEvents: { event: NonNullable<Json> }[];
  };
}): TotalAmount => {
  return foldInventoryItemEvents(
    createInitialAmount(args.initialAmount),
    args.inventoryItem.InventoryItemEvents.map(({ event }) =>
      itemEventSchema.parse(event),
    ),
  );
};

const lifeSpanToDb = (lifespan: LifeSpanInYears): number => {
  return lifespan === 'infinite' ? 0 : lifespan;
};
