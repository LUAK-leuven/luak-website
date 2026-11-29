import { expect } from 'vitest';

import type { TestDao } from '#test/testDao';
import { integrationTest } from '#test/vitest/fixtures';

const addFullTopo = (testDao: TestDao) =>
  testDao.addTopo({
    amount: 2,
    title: 'Mapping topo',
    authors: ['Marc Bott', 'Jane Doe'],
    condition: 'good',
    countries: ['Belgium'],
    details: 'A detailed description',
    place_in_library: 'France',
    tags: [' Epicenter '],
    types_of_climbing: ['Sport climbing', 'Multipitch'],
    year_published: 2021,
  });

const addMinimalTopo = (testDao: TestDao) => testDao.addTopo();

integrationTest.describe('SupabaseTopoRepository topo mapping', () => {
  integrationTest(
    'getDetails maps all fields of a topo',
    async ({
      services: {
        testDao,
        prodServices: { topoRepo },
      },
    }) => {
      const { topoId } = await addFullTopo(testDao());

      const details = await topoRepo().getDetails(topoId);

      expect(details).toStrictEqual({
        id: topoId,
        amount: 2,
        authors: ['Marc Bott', 'Jane Doe'],
        condition: 'good',
        countries: ['Belgium'],
        details: 'A detailed description',
        languages: [],
        placeInLibrary: 'France',
        tags: ['Epicenter'],
        title: 'Mapping topo',
        typesOfClimbing: ['Sport climbing', 'Multipitch'],
        yearPublished: 2021,
      });
    },
  );

  integrationTest(
    'getDetails maps missing optional fields to undefined',
    async ({
      services: {
        testDao,
        prodServices: { topoRepo },
      },
    }) => {
      const { topoId } = await addMinimalTopo(testDao());

      const details = await topoRepo().getDetails(topoId);

      expect(details).toStrictEqual({
        id: topoId,
        amount: 1,
        authors: [],
        condition: undefined,
        countries: [],
        details: undefined,
        languages: [],
        placeInLibrary: 'test',
        tags: [],
        title: 'Test topo',
        typesOfClimbing: [],
        yearPublished: undefined,
      });
    },
  );

  integrationTest(
    'getTopoLibrary maps all fields and undefined year_published',
    async ({
      services: {
        testDao,
        prodServices: { topoRepo },
      },
    }) => {
      const { topoId: fullTopoId } = await addFullTopo(testDao());
      const { topoId: bareTopoId } = await addMinimalTopo(testDao());

      const library = await topoRepo().getTopoLibrary();

      expect(library.find((topo) => topo.id === fullTopoId)).toStrictEqual({
        id: fullTopoId,
        authors: ['Marc Bott', 'Jane Doe'],
        condition: 'good',
        countries: ['Belgium'],
        placeInLibrary: 'France',
        tags: ['Epicenter'],
        title: 'Mapping topo',
        typesOfClimbing: ['Sport climbing', 'Multipitch'],
        yearPublished: 2021,
        amount: 2,
        details: 'A detailed description',
        languages: [],
      });
      expect(library.find((topo) => topo.id === bareTopoId)).toStrictEqual({
        id: bareTopoId,
        authors: [],
        condition: undefined,
        countries: [],
        placeInLibrary: 'test',
        tags: [],
        title: 'Test topo',
        typesOfClimbing: [],
        yearPublished: undefined,
        amount: 1,
        details: undefined,
        languages: [],
      });
    },
  );

  integrationTest(
    'getTopos maps year_published and rental item id',
    async ({
      services: {
        testDao,
        prodServices: { topoRepo },
      },
    }) => {
      const { topoId: fullTopoId, rentalItemId: fullRentalItemId } =
        await addFullTopo(testDao());
      const { topoId: bareTopoId, rentalItemId } =
        await addMinimalTopo(testDao());

      const topos = await topoRepo().getTopos();

      expect(topos.find((topo) => topo.id === fullTopoId)).toStrictEqual({
        id: fullTopoId,
        rentalItemId: fullRentalItemId,
        title: 'Mapping topo',
        initialAmount: 2,
        yearPublished: 2021,
      });
      expect(topos.find((topo) => topo.id === bareTopoId)).toStrictEqual({
        id: bareTopoId,
        rentalItemId,
        title: 'Test topo',
        initialAmount: 1,
        yearPublished: undefined,
      });
    },
  );
});
