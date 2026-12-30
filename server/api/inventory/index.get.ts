import * as z from 'zod';

import luakEventHandler from '#server/luakEventHandler';
import type { RentalItemWithAvailability } from '#shared/api/rest/rental/availability';
import {
  RentalItemType,
  rentalItemTypeSchema,
} from '#shared/api/rest/rental/rentalItem';

const querySchema = z.object({
  itemType: rentalItemTypeSchema,
  includeArchived: z.literal(['true', 'false']).default('false'),
});

export default luakEventHandler<RentalItemWithAvailability[]>(
  async ({ services: { rentalItemRepo }, getQueryParams }) => {
    const queryParams = await getQueryParams(querySchema);

    let items: RentalItemWithAvailability[];
    switch (queryParams.itemType) {
      case RentalItemType.gear:
        items = await rentalItemRepo().getAllRentalGearItems();
        break;
      case RentalItemType.topo:
        items = await rentalItemRepo().getAllRentalTopoItems();
        break;
      default:
        throw new Error(`Unsupported item type: ${queryParams.itemType}`);
    }
    if (queryParams.includeArchived === 'true') return items;

    return items.filter((item) => item.totalAmount > 0);
  },
);
