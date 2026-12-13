import { expect } from '@playwright/test';

import type { RentalItem } from '#shared/domain/rental/rentalItem';
import { authStateFile, test } from '#test/e2e/fixtures';
import {
  AddInventoryItemPage,
  type NewGearStep,
} from '#test/e2e/pages/board/inventory/AddInventoryItem.page';

test.use({ storageState: authStateFile('boardMember') });

test('Navigate to add new gear step', async ({ luakPage }) => {
  const boardSectionPage = await luakPage.toBoardSection();
  const addInventoryItemPage = await boardSectionPage.addInventoryItem();

  const gearNewOrExisting = await addInventoryItemPage.chooseGear();
  await expect(gearNewOrExisting.description).toBeVisible();

  const selectRentalItem = await gearNewOrExisting.selectExisting();
  await selectRentalItem.select('120cm sling');
  const newGearStep = await selectRentalItem.next();
  await expect(newGearStep.itemName).toBeVisible();
});

const newGearTest = test.extend<{
  newGearStep: NewGearStep;
  rentalItem: RentalItem;
}>({
  rentalItem: async ({ services: { rentalTestRepository } }, use) => {
    const [rentalItem] =
      await rentalTestRepository().getRandomSeededGearRentalItems();
    await use(rentalItem);
  },

  newGearStep: async ({ page, rentalItem }, use) => {
    const addInventoryItemPage = new AddInventoryItemPage(page);

    const newGearStep = await addInventoryItemPage.navigateToStep(
      'NewGear',
      rentalItem.id,
    );
    await use(newGearStep);
  },
});

// TODO LUAK-44: verify in inventory items have been added correctly

newGearTest('a minimal case', async ({ newGearStep, rentalItem, luakPage }) => {
  await expect(newGearStep.itemName).toHaveText(rentalItem.name);

  await newGearStep.fillForm({
    quantity: 1,
    lifeSpan: 10,
  });
  await newGearStep.submit();

  await expect(luakPage.toastMessage).toContainText('success');
});

newGearTest('a full case', async ({ newGearStep, rentalItem, luakPage }) => {
  await expect(newGearStep.itemName).toHaveText(rentalItem.name);

  await newGearStep.fillForm({
    description: 'A detailed description',
    purchaseDate: [2024, 6],
    productionDate: [2024, 5],
    quantity: 2,
    lifeSpan: 10,
  });
  await newGearStep.submit();

  await expect(luakPage.toastMessage).toContainText('success');
});

newGearTest(
  'Infinite lifespan',
  async ({ newGearStep, rentalItem, luakPage }) => {
    await expect(newGearStep.itemName).toHaveText(rentalItem.name);

    await newGearStep.fillForm({
      quantity: 1,
      lifeSpan: 0,
    });
    await newGearStep.submit();

    await expect(luakPage.toastMessage).toContainText('success');
  },
);
