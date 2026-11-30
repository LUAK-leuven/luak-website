import type { InventoryItemEvent } from '#shared/api/rest/inventory';
import type { TopoId, UnsavedTopo } from '#shared/api/rest/topo';
import type { TopoLibraryRecord } from '#shared/domain/topo/topo';

export interface TopoRepository {
  getDetails(topoId: TopoId): Promise<TopoLibraryRecord>;
  getTopoLibrary(): Promise<TopoLibraryRecord[]>;
  getAllTopoInventoryItemEvents(): Promise<
    Partial<Record<TopoId, InventoryItemEvent[]>>
  >;

  create(topo: UnsavedTopo): Promise<TopoId>;
}
