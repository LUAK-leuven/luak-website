import type { Page } from '@playwright/test';

import { GearDetailsPage } from '#test/e2e/pages/gear/details.page';

export class InventoryPage {
  readonly path = '/board/inventory';

  constructor(private readonly page: Page) {}

  async navigate() {
    await this.page.goto(this.path);
  }

  static async navigate(page: Page) {
    const gearInventoryPage = new InventoryPage(page);
    await gearInventoryPage.navigate();
    return gearInventoryPage;
  }

  gearItem(itemName: string) {
    const row = this.page.getByTestId(`rentalItem-${itemName}`);
    return {
      navigateToDetails: async () => {
        await row.getByTestId('linkToDetails').click();
        return new GearDetailsPage(this.page);
      },
      availableAmount: row.getByTestId('availableAmount'),
      totalAmount: row.getByTestId('totalAmount'),
    };
  }

  async selectTab(tab: 'gear' | 'topos') {
    await this.page.getByRole('tab', { name: tab }).click();
  }

  topoItem(title: string) {
    const row = this.page.getByTestId(`rentalItem-${title}`);
    return {
      availableAmount: row.getByTestId('availableAmount'),
      totalAmount: row.getByTestId('totalAmount'),
    };
  }
}
