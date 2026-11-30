import type {
  GearInventoryId,
  GearItemId,
  GearRetirementInfo,
  UnsavedGearItem,
} from '#shared/api/rest/gear';
import type { InventoryItemEvent } from '#shared/api/rest/inventory';
import type { RentalItemId } from '#shared/api/rest/rental/rentalItem';
import type {
  GearInventoryRecord,
  GearItemRecord,
  InventoryItemId,
} from '#shared/domain/inventory/InventoryItem';

export interface InventoryRepository {
  getInventoryDetails(id: RentalItemId): Promise<GearInventoryRecord[]>;
  getGearItem(id: GearItemId): Promise<GearItemRecord>;
  getInventoryItemEvents(
    inventoryItemId: InventoryItemId,
  ): Promise<InventoryItemEvent[]>;
  getAllGearInventoryItemEvents(): Promise<
    (InventoryItemEvent & { gearInventoryId: GearInventoryId })[]
  >;

  getRetirements(): Promise<GearRetirementInfo[]>;

  create(item: UnsavedGearItem): Promise<GearInventoryId>;
}
