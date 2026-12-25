import type { RentalItemWithAvailability } from '#shared/api/rest/availability';
import type { DepositFee } from '#shared/api/rest/rental/DepositFee';
import type {
  RentalItemId,
  RentalItemName,
  UnsavedRentalItem,
} from '#shared/api/rest/rentalItem';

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
