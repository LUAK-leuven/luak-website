import luakEventHandler from '#server/luakEventHandler';
import type { TopoLibraryItem } from '#shared/api/rest/topo';

export default luakEventHandler(
  async ({ services: { topoService } }): Promise<TopoLibraryItem[]> => {
    return topoService().getTopoLibrary();
  },
);
