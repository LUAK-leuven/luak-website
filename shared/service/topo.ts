import type {
  TopoDetails,
  TopoId,
  TopoLibraryItem,
} from '#shared/api/rest/topo';
import type { TopoRepository } from '#shared/domain/topo/repository';
import type { TopoService } from '#shared/domain/topo/service';

export class TopoServiceImpl implements TopoService {
  constructor(private readonly topoRepository: TopoRepository) {}

  readonly getDetails = async (topoId: TopoId): Promise<TopoDetails> => {
    return await this.topoRepository.getDetails(topoId);
  };

  readonly getTopoLibrary = async (): Promise<TopoLibraryItem[]> => {
    const topos = await this.topoRepository.getTopoLibrary();

    return topos.filter((topo) => topo.amount > 0);
  };
}
