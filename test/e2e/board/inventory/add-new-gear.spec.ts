import { expect } from '@playwright/test';

import { authStateFile, test } from '#test/e2e/fixtures';

test.use({ storageState: authStateFile('boardMember') });

test('Navigate to add new gear step', async ({ luakPage }) => {
  const boardSectionPage = await luakPage.toBoardSection();
  const addInventoryItemPage = await boardSectionPage.addInventoryItem();

  const gearNewOrExisting = await addInventoryItemPage.chooseGear();
  await expect(gearNewOrExisting.description).toBeVisible();

  const selectRentalItem = await gearNewOrExisting.selectExisting();
  await selectRentalItem.select('120cm sling');
});
