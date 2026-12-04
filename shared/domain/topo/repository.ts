import type { RentalItemId } from '#shared/api/rest/rental/rentalItem';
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
