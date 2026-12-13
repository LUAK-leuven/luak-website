import { expect } from '@playwright/test';

import { RentalItemType } from '#shared/api/rest/rental/rentalItem';
import type { RentalItem } from '#shared/domain/rental/rentalItem';
import { anUnsavedRentalItem } from '#test/builders/RentalItem';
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
  rentalItem: async (
    {
      services: {
        prodServices: { rentalItemRepo },
      },
    },
    use,
  ) => {
    const rentalItem = anUnsavedRentalItem({ type: RentalItemType.gear });
    const rentalItemId = await rentalItemRepo().create(rentalItem);

    await use({
      id: rentalItemId,
      name: rentalItem.name,
      depositFee: rentalItem.depositFee,
    });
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

newGearTest(
  'a minimal case',
  async ({ newGearStep, rentalItem, luakPage, page }) => {
    await expect(newGearStep.itemName).toHaveText(rentalItem.name);

    await newGearStep.fillForm({
      quantity: 1,
      lifeSpan: 10,
    });
    await newGearStep.submit();

    await expect(luakPage.toastMessage).toContainText('success');
    await expect(page).toHaveURL(/.*\/board\/gear\/.*/);

    const inventoryPage = await luakPage.toInventory();
    await inventoryPage.selectTab('gear');
    const topoItem = inventoryPage.gearItem(rentalItem.name);
    await expect(topoItem.totalAmount).toHaveText('1');
  },
);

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

  const inventoryPage = await luakPage.toInventory();
  await inventoryPage.selectTab('gear');
  const topoItem = inventoryPage.gearItem(rentalItem.name);
  await expect(topoItem.totalAmount).toHaveText('2');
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
