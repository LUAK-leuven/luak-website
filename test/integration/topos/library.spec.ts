import { expect } from 'vitest';

import {
  createItemArchivedAmount,
  createItemLostAmount,
} from '#shared/api/rest/inventory';
import { createTopoId, type TopoLibraryItem } from '#shared/api/rest/topo';
import { getBy } from '#shared/utils/utils';
import { integrationTest } from '#test/vitest/fixtures';

const idTopoFlone = createTopoId('539bca6e-417e-44b3-8e6a-fecf223b49a2');
const idTopoAilefroide = createTopoId('184c489c-bee4-4a09-87d1-2b711e2a1248');

integrationTest.beforeEach(async ({ services: { testDao } }) => {
  await testDao().addInventoryItemEvent({
    itemId: idTopoAilefroide,
    event: {
      eventName: 'ItemLostEvent',
      lostAmount: createItemLostAmount(1),
    },
  });
  await testDao().addInventoryItemEvent({
    itemId: idTopoFlone,
    event: {
      eventName: 'ItemArchivedEvent',
      amount: createItemArchivedAmount(1),
    },
  });
});

integrationTest(
  'Does not return topos with total amount 0 for non-board members',
  async ({ $fetch }) => {
    const library = await $fetch<TopoLibraryItem[]>(
      '/api/topos/library',
      'paidMembership',
    );

    expect(library.map((topo) => topo.id)).not.toContain(idTopoAilefroide);
    expect(getBy(library, 'id', idTopoFlone).amount).toBe(1);
    expect(library.filter((topo) => topo.amount === 0)).toEqual([]);
  },
);

integrationTest(
  'Also returns topos with total amount 0 for board members',
  async ({ $fetch }) => {
    const library = await $fetch<TopoLibraryItem[]>(
      '/api/topos/library',
      'boardMember',
    );

    expect(getBy(library, 'id', idTopoAilefroide).amount).toBe(0);
    expect(getBy(library, 'id', idTopoFlone).amount).toBe(1);
  },
);
