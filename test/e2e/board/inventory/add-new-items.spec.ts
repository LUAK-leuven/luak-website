import { expect } from '@playwright/test';

import { createDepositFee } from '#shared/api/rest/rental';
import {
  createRentalItemName,
  RentalItemType,
} from '#shared/api/rest/rental/rentalItem';
import { authStateFile, test } from '#test/e2e/fixtures';
import type { AddInventoryItemPage } from '#test/e2e/pages/board/inventory/AddInventoryItem.page';

const newTopoTest = test.extend<{ addNewTopoPage: AddInventoryItemPage }>({
  // eslint-disable-next-line no-empty-pattern
  storageState: async ({}, use) => {
    await use(authStateFile('boardMember'));
  },

  addNewTopoPage: async ({ luakPage }, use) => {
    const boardSectionPage = await luakPage.toBoardSection();
    const addInventoryItemPage = await boardSectionPage.addInventoryItem();

    await addInventoryItemPage.chooseItemType('topo');
    await expect(
      addInventoryItemPage.topoNewOrExistingDescription,
    ).toBeVisible();

    await addInventoryItemPage.selectTopoNewOrExisting('New topo');
    await expect(addInventoryItemPage.newTopoForm).toBeVisible();

    await use(addInventoryItemPage);
  },
});

newTopoTest(
  'Add a new topo to the inventory - minimal case',
  async ({ addNewTopoPage, luakPage }) => {
    await addNewTopoPage.fillNewTopoForm({
      title: 'A minimal topo',
      publicationYear: 2024,
      placeInLibrary: 'belgie',
      countries: ['France'],
      topoCondition: 'Good',
      typesOfClimbing: ['Multipitch'],
      languages: ['English'],
    });
    await addNewTopoPage.submit();

    await expect(luakPage.toastMessage).toContainText('success');
  },
);

newTopoTest(
  'Add a new topo to the inventory - full case',
  async ({ addNewTopoPage, luakPage }) => {
    await addNewTopoPage.fillNewTopoForm({
      title: 'A minimal topo',
      publicationYear: 2024,
      authors: ['me', 'and', 'you'],
      countries: ['France', 'Italy'],
      topoCondition: 'Used',
      typesOfClimbing: ['Multipitch', 'Sport climbing'],
      tags: ['calanques', 'banana'],
      placeInLibrary: 'france',
      details: 'This is a very interesting topo about climbing',
      languages: ['English', 'Dutch', 'German'],
    });
    await addNewTopoPage.submit();

    await expect(luakPage.toastMessage).toContainText('success');
  },
);

newTopoTest(
  'Add a new topo to the inventory - topo already exists',
  async ({
    addNewTopoPage,
    luakPage,
    services: {
      prodServices: { rentalItemRepo },
    },
  }) => {
    await rentalItemRepo().create({
      name: createRentalItemName('A Topo (2000)'),
      depositFee: createDepositFee(0),
      type: RentalItemType.topo,
    });

    await addNewTopoPage.fillNewTopoForm({
      title: 'A Topo',
      publicationYear: 2000,
      placeInLibrary: 'belgie',
      countries: ['France'],
      topoCondition: 'Good',
      typesOfClimbing: ['Multipitch'],
      languages: ['English'],
    });
    await addNewTopoPage.submit();

    await expect(luakPage.toastMessage).toContainText(
      "A topo with this title and publication year already exists. Use the 'existing topo' flow to add a new copy instead.",
    );
  },
);
