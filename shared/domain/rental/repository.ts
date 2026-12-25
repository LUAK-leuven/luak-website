import type { RentalForItem } from '#shared/api/rest/gear';
import type { RentalSummary } from '#shared/api/rest/rental/rental';
import type { RentalItemId } from '#shared/api/rest/rentalItem';

export interface RentalRepository {
  getRentalsFor(rentalItemId: RentalItemId): Promise<RentalForItem[]>;

  getAllRentals(): Promise<RentalSummary[]>;
}
