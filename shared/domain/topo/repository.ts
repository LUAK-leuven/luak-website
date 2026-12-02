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

  create(topo: UnsavedTopo): Promise<TopoId>;

  getDistinctTopoLibraryValues(): Promise<ExistingTopoLibraryValues>;
}
