import type {
  RentalItemId,
  RentalItemName,
} from '#shared/api/rest/rental/rentalItem';
import type {
  ExistingTopoLibraryValues,
  NewTopoForExistingRentalItem,
  Title,
  TopoDetails,
  TopoId,
  TopoLibraryItem,
  YearPublished,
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

  findExisting(args: {
    title: Title;
    yearPublished: YearPublished;
  }): Promise<RentalItemId | undefined>;

  getDistinctTopoLibraryValues(): Promise<ExistingTopoLibraryValues>;
}

export class DuplicateRentalItemNameException extends Error {
  constructor(rentalItemName: RentalItemName) {
    super(`Rental item with name '${rentalItemName}' already exists`);
    this.name = 'DuplicateRentalItemNameError';
  }
}
