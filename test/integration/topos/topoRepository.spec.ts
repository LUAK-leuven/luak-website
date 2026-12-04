import { expect } from 'vitest';

import {
  createPlaceInLibrary,
  createTitle,
  createYearPublished,
  TopoCondition,
} from '#shared/api/rest/topo';
import { aRandomRentalItemId } from '#test/builders/rental';
import { anUnsavedRentalItem } from '#test/builders/RentalItem';
import {
  aNewTopoForExistingRentalItem,
  aNewTopoWithNewRentalItem,
} from '#test/builders/topo';
import type { TestDao } from '#test/testDao';
import { integrationTest } from '#test/vitest/fixtures';

const addFullTopo = (testDao: TestDao) =>
  testDao.addTopo({
    ...aNewTopoForExistingRentalItem({
      title: 'Mapping topo',
      authors: ['Marc Bott', 'Jane Doe'],
      condition: TopoCondition.good,
      countries: ['Belgium'],
      details: 'A detailed description',
      placeInLibrary: 'France',
      tags: [' Epicenter '],
      typesOfClimbing: ['Sport climbing', 'Multipitch'],
      yearPublished: 2021,
      languages: ['Dutch', 'English'],
    }),
    amount: 1,
  });

const addMinimalTopo = (testDao: TestDao) =>
  testDao.addTopo({
    ...aNewTopoForExistingRentalItem({
      title: 'Minimal topo',
      authors: [],
      condition: TopoCondition.good,
      countries: [],
      details: undefined,
      placeInLibrary: 'France',
      tags: [],
      typesOfClimbing: ['Sport climbing'],
      yearPublished: 2021,
      languages: ['nl'],
    }),
    amount: 1,
  });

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
        amount: 1,
        authors: ['Marc Bott', 'Jane Doe'],
        condition: 'good',
        countries: ['Belgium'],
        details: 'A detailed description',
        languages: ['Dutch', 'English'],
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
        condition: TopoCondition.good,
        countries: [],
        details: undefined,
        languages: ['nl'],
        placeInLibrary: 'France',
        tags: [],
        title: 'Minimal topo',
        typesOfClimbing: ['Sport climbing'],
        yearPublished: 2021,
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
        amount: 1,
        details: 'A detailed description',
        languages: ['Dutch', 'English'],
      });
      expect(library.find((topo) => topo.id === bareTopoId)).toStrictEqual({
        id: bareTopoId,
        authors: [],
        condition: TopoCondition.good,
        countries: [],
        placeInLibrary: 'France',
        tags: [],
        title: 'Minimal topo',
        typesOfClimbing: ['Sport climbing'],
        yearPublished: 2021,
        amount: 1,
        details: undefined,
        languages: ['nl'],
      });
    },
  );
});

integrationTest(
  'createForExistingRentalItem - inserts a new record in Inventory and Topos tables',
  async ({
    services: {
      prodServices: { topoRepo, rentalItemRepo, topoService },
    },
  }) => {
    const rentalItemId = await rentalItemRepo().create(anUnsavedRentalItem());

    const topoId = await topoRepo().createForExistingRentalItem(
      aNewTopoForExistingRentalItem({
        rentalItemId,
        title: 'A new topo',
        authors: ['Me'],
        yearPublished: 2012,
        condition: TopoCondition.asGoodAsNew,
        typesOfClimbing: ['Sport climbing'],
        placeInLibrary: 'Belgium',
        details: 'A very good topo',
        languages: ['nl'],
      }),
    );

    const topo = await topoService().getDetails(topoId);
    expect(topo.title).toBe('A new topo');
    expect(topo.authors).toStrictEqual(['Me']);
    expect(topo.yearPublished).toBe(2012);
    expect(topo.condition).toBe(TopoCondition.asGoodAsNew);
    expect(topo.typesOfClimbing).toStrictEqual(['Sport climbing']);
    expect(topo.placeInLibrary).toBe('Belgium');
    expect(topo.details).toBe('A very good topo');
    expect(topo.languages).toStrictEqual(['nl']);
  },
);

integrationTest(
  'createForExistingRentalItem - throws when no rental item with the given rentalItemId exists',
  async ({
    services: {
      prodServices: { topoRepo },
    },
  }) => {
    const create = async () =>
      await topoRepo().createForExistingRentalItem(
        aNewTopoForExistingRentalItem({
          rentalItemId: aRandomRentalItemId(),
        }),
      );

    await expect(create).rejects.toThrow(
      'insert or update on table "Inventory" violates foreign key constraint "Inventory_rental_item_id_fkey"',
    );
  },
);

integrationTest(
  'createForExistingRentalItem - throws when the UnsavedTopo is invalid',
  async ({
    services: {
      prodServices: { topoRepo },
    },
  }) => {
    const create = async () =>
      await topoRepo().createForExistingRentalItem({
        rentalItemId: aRandomRentalItemId(),
        title: createTitle('A new topo'),
        authors: [],
        yearPublished: createYearPublished(2012),
        condition: TopoCondition.asGoodAsNew,
        typesOfClimbing: [],
        placeInLibrary: createPlaceInLibrary('Belgium'),
        details: undefined,
        languages: [],
        countries: [],
        tags: [],
      });

    await expect(create).rejects.toThrow(new Error('Invalid topo'));
  },
);

integrationTest(
  'createWithNewRentalItem - inserts a new record in Inventory and Topos tables',
  async ({
    services: {
      prodServices: { topoRepo, topoService },
    },
  }) => {
    const { topoId } = await topoRepo().createWithNewRentalItem(
      aNewTopoWithNewRentalItem({
        title: 'A new topo',
        authors: ['Me'],
        yearPublished: 2012,
        condition: TopoCondition.asGoodAsNew,
        typesOfClimbing: ['Sport climbing'],
        placeInLibrary: 'Belgium',
        details: 'A very good topo',
        languages: ['nl'],
      }),
    );

    const topo = await topoService().getDetails(topoId);
    expect(topo.title).toBe('A new topo');
    expect(topo.authors).toStrictEqual(['Me']);
    expect(topo.yearPublished).toBe(2012);
    expect(topo.condition).toBe(TopoCondition.asGoodAsNew);
    expect(topo.typesOfClimbing).toStrictEqual(['Sport climbing']);
    expect(topo.placeInLibrary).toBe('Belgium');
    expect(topo.details).toBe('A very good topo');
    expect(topo.languages).toStrictEqual(['nl']);
  },
);

integrationTest(
  'createWithNewRentalItem - throws when a topo with the same RentalItemName (title & publication year) exists',
  async ({
    services: {
      prodServices: { topoRepo },
    },
  }) => {
    await topoRepo().createWithNewRentalItem(
      aNewTopoWithNewRentalItem({
        title: createTitle('A new topo'),
        yearPublished: createYearPublished(2012),
      }),
    );

    const create = async () =>
      await topoRepo().createWithNewRentalItem(
        aNewTopoWithNewRentalItem({
          title: createTitle('A new topo'),
          yearPublished: createYearPublished(2012),
        }),
      );

    // TODO: LUAK-44 map to custom error for duplicate rental item name
    await expect(create).rejects.toThrow(
      'duplicate key value violates unique constraint "unique_rental_item_name"',
    );
  },
);

integrationTest(
  'createWithNewRentalItem - throws when the UnsavedTopo is invalid',
  async ({
    services: {
      prodServices: { topoRepo },
    },
  }) => {
    const create = async () =>
      await topoRepo().createWithNewRentalItem({
        title: createTitle('A new topo'),
        authors: [],
        yearPublished: createYearPublished(2012),
        condition: TopoCondition.asGoodAsNew,
        typesOfClimbing: [],
        placeInLibrary: createPlaceInLibrary('Belgium'),
        details: undefined,
        languages: [],
        countries: [],
        tags: [],
      });

    await expect(create).rejects.toThrow(new Error('Invalid topo'));
  },
);
