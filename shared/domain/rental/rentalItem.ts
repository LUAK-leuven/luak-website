import type { DepositFee } from '#shared/api/rest/rental';
import type { RentalItemWithAvailability } from '#shared/api/rest/rental/availability';
import type {
  RentalItemId,
  RentalItemName,
  UnsavedRentalItem,
} from '#shared/api/rest/rental/rentalItem';

export interface RentalItemRepository {
  getAllRentalGearItems(): Promise<RentalItemWithAvailability[]>;
  getAllRentalTopoItems(): Promise<RentalItemWithAvailability[]>;

  create(item: UnsavedRentalItem): Promise<RentalItemId>;
}

export type RentalItem = {
  id: RentalItemId;
  name: RentalItemName;
  depositFee: DepositFee;
};
