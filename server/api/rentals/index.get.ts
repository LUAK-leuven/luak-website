import luakEventHandler from '#server/luakEventHandler';
import type { RentalSummary } from '#shared/api/rest/rental/rental';

export default luakEventHandler<RentalSummary[]>(
  async ({ services: { rentalRepo } }) => {
    return await rentalRepo().getAllRentals();
  },
);
