import type {
  RentalItemId,
  RentalItemName,
} from '#shared/api/rest/rental/rentalItem';
import type {
  ExistingTopoLibraryValues,
  NewTopoForExistingRentalItem,
  TopoDetails,
  TopoId,
  TopoLibraryItem,
} from '#shared/api/rest/topo';

export interface TopoRepository {
  getDetails(topoId: TopoId): Promise<TopoDetails>;
  getTopoLibrary(): Promise<TopoLibraryItem[]>;

  createForExistingRentalItem(
    topo: NewTopoForExistingRentalItem,
  ): Promise<TopoId>;
  createWithNewRentalItem(
    topo: Omit<NewTopoForExistingRentalItem, 'rentalItemId'>,
  ): Promise<{ topoId: TopoId; rentalItemId: RentalItemId }>;

  getDistinctTopoLibraryValues(): Promise<ExistingTopoLibraryValues>;
}

export class DuplicateRentalItemNameException extends Error {
  constructor(rentalItemName: RentalItemName) {
    super(`Rental item with name '${rentalItemName}' already exists`);
    this.name = 'DuplicateRentalItemNameError';
  }
}
