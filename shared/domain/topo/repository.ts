import type { RentalItemId } from '#shared/api/rest/rental/rentalItem';
import type {
  ExistingTopoLibraryValues,
  TopoDetails,
  TopoId,
  TopoLibraryItem,
  UnsavedTopo,
} from '#shared/api/rest/topo';

export interface TopoRepository {
  getDetails(topoId: TopoId): Promise<TopoDetails>;
  getTopoLibrary(): Promise<TopoLibraryItem[]>;

  createForExistingRentalItem(topo: UnsavedTopo): Promise<TopoId>;
  createWithNewRentalItem(
    topo: Omit<UnsavedTopo, 'rentalItemId'>,
  ): Promise<{ topoId: TopoId; rentalItemId: RentalItemId }>;

  getDistinctTopoLibraryValues(): Promise<ExistingTopoLibraryValues>;
}
