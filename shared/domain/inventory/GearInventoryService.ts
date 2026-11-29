import type { GearInventoryDetails, GearItemId } from '#shared/api/rest/gear';

export interface GearInventoryService {
  getDetails(id: GearItemId): Promise<GearInventoryDetails>;
}
