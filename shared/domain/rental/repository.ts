import type { RentalForItem } from '#shared/api/rest/gear';
import type { RentalId, RentalSummary } from '#shared/api/rest/rental/rental';
import type { RentalItemId } from '#shared/api/rest/rentalItem';
import type { Rental } from '#shared/domain/rental/Rental';

export interface RentalRepository {
  getRentalsFor(rentalItemId: RentalItemId): Promise<RentalForItem[]>;

  getAllRentals(): Promise<RentalSummary[]>;

  save(rental: Rental): Promise<RentalId>;
}
