import luakEventHandler from '#server/luakEventHandler';
import type { GearRetirementInfo } from '#shared/api/rest/gear';

export default luakEventHandler<GearRetirementInfo[]>(
  async ({ services: { inventoryRepo } }) => {
    return await inventoryRepo().getRetirements();
  },
);
