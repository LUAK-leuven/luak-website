import { expect, test } from 'vitest';

import { createTotalAmount } from '#shared/api/rest/inventory';
import { createPlaceInLibrary } from '#shared/api/rest/topo';
import type { TopoLibraryRecord } from '#shared/domain/topo/topo';
import { TopoServiceImpl } from '#shared/service/topo';
import { aRandomTopoId, aTopo } from '#test/builders/topo';
import { topoRepositoryMock } from '#test/mocks';

test.describe('TopoService', () => {
  test('maps topo details and folds inventory events', async () => {
    const topoId = aRandomTopoId();
    const topoRepository = topoRepositoryMock({
      getDetails: () =>
        Promise.resolve(
          aTopo({
            id: topoId,
            placeInLibrary: createPlaceInLibrary('A1'),
          }),
        ),
    });

    const details = await new TopoServiceImpl(topoRepository).getDetails(
      topoId,
    );

    expect(details).toMatchObject({
      id: topoId,
      placeInLibrary: 'A1',
      amount: 1,
    });
  });

  test('filters archived topos', async () => {
    const inStockTopoId = aRandomTopoId();
    const topoRepository = topoRepositoryMock({
      getTopoLibrary: () =>
        Promise.resolve([
          aTopo({
            id: inStockTopoId,
          }),
          aTopo({
            id: aRandomTopoId(),
            amount: createTotalAmount(0),
          }),
        ] satisfies TopoLibraryRecord[]),
    });

    const topos = await new TopoServiceImpl(topoRepository).getTopoLibrary();

    expect(topos.map((topo) => topo.id)).toEqual([inStockTopoId]);
  });
});
