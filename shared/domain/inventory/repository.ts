import type {
  GearInventoryId,
  GearItemId,
  GearRetirementInfo,
  UnsavedGearItem,
} from '#shared/api/rest/gear';
import type { RentalItemId } from '#shared/api/rest/rental/rentalItem';
import type {
  GearInventoryRecord,
  GearItemRecord,
} from '#shared/domain/inventory/InventoryItem';

export interface InventoryRepository {
  getInventoryDetails(id: RentalItemId): Promise<GearInventoryRecord[]>;
  getGearItem(id: GearItemId): Promise<GearItemRecord>;

  getRetirements(): Promise<GearRetirementInfo[]>;

  create(item: UnsavedGearItem): Promise<GearInventoryId>;
}
