import { expect } from '@playwright/test';

import { createDepositFee } from '#shared/api/rest/rental';
import {
  createRentalItemName,
  RentalItemType,
} from '#shared/api/rest/rental/rentalItem';
import { authStateFile, test } from '#test/e2e/fixtures';
import {
  AddInventoryItemPage,
  type NewTopo,
} from '#test/e2e/pages/board/inventory/AddInventoryItem.page';
import { TopoDetailsPage } from '#test/e2e/pages/topos/details.page';

test.use({
  storageState: authStateFile('boardMember'),
});

test('Navigate to add new topo step', async ({ luakPage }) => {
  const boardSectionPage = await luakPage.toBoardSection();
  const addInventoryItemPage = await boardSectionPage.addInventoryItem();

  const topoNewOrExistingStep = await addInventoryItemPage.chooseTopo();
  await expect(topoNewOrExistingStep.description).toBeVisible();

  const newTopoStep = await topoNewOrExistingStep.chooseNewTopo();
  await expect(newTopoStep.newTopoForm).toBeVisible();
});

const newTopoTest = test.extend<{ addNewTopoStep: NewTopo }>({
  addNewTopoStep: async ({ page }, use) => {
    const addInventoryItemPage = new AddInventoryItemPage(page);
    const newTopoStep = await addInventoryItemPage.navigateToStep('NewTopo');

    await expect(newTopoStep.newTopoForm).toBeVisible();

    await use(newTopoStep);
  },
});

newTopoTest(
  'Add a new topo to the inventory - minimal case',
  async ({ addNewTopoStep, luakPage, page }) => {
    await addNewTopoStep.fillNewTopoForm({
      title: 'A minimal topo',
      publicationYear: 2024,
      placeInLibrary: 'belgie',
      countries: ['France'],
      topoCondition: 'Good',
      typesOfClimbing: ['Multipitch'],
      languages: ['English'],
    });
    await addNewTopoStep.submit();

    await expect(luakPage.toastMessage).toContainText('success');
    await expect(page).toHaveURL(/.*\/topos\/.*/);

    const topoPage = new TopoDetailsPage(page);
    await topoPage.expectFields({
      title: 'A minimal topo',
      typesOfClimbing: 'Multipitch',
      countries: 'France',
      condition: 'Good',
      languages: 'English',
      placeInLibrary: 'belgie',
      yearPublished: 2024,
      amount: 1,
    });

    const inventoryPage = await luakPage.toInventory();
    await inventoryPage.selectTab('topos');
    const topoItem = inventoryPage.topoItem('A minimal topo (2024)');
    await expect(topoItem.totalAmount).toHaveText('1');
  },
);

newTopoTest(
  'Add a new topo to the inventory - full case',
  async ({ addNewTopoStep, luakPage, page }) => {
    await addNewTopoStep.fillNewTopoForm({
      title: 'A full topo',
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
    await addNewTopoStep.submit();

    await expect(luakPage.toastMessage).toContainText('success');
    await expect(page).toHaveURL(/.*\/topos\/.*/);

    const topoPage = new TopoDetailsPage(page);
    await topoPage.expectFields({
      title: 'A full topo',
      authors: 'me, and, you',
      details: 'This is a very interesting topo about climbing',
      typesOfClimbing: 'Multipitch, Sport climbing',
      countries: 'France, Italy',
      condition: 'Used',
      languages: 'English, Dutch, German',
      placeInLibrary: 'france',
      yearPublished: 2024,
      amount: 1,
      tags: 'calanques, banana',
    });
  },
);

newTopoTest(
  'Add a new topo to the inventory - topo already exists',
  async ({
    addNewTopoStep,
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

    await addNewTopoStep.fillNewTopoForm({
      title: 'A Topo',
      publicationYear: 2000,
      placeInLibrary: 'belgie',
      countries: ['France'],
      topoCondition: 'Good',
      typesOfClimbing: ['Multipitch'],
      languages: ['English'],
    });
    await addNewTopoStep.submit();

    await expect(luakPage.toastMessage).toContainText(
      "A topo with this title and publication year already exists. Use the 'existing topo' flow to add a new copy instead.",
    );
  },
);
