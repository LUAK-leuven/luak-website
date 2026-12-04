import type { Locator, Page } from '@playwright/test';

import { navigateTo } from '#test/e2e/fixtures';
import { AddInventoryItemPage } from '#test/e2e/pages/board/inventory/AddInventoryItem.page';

export class BoardSectionPage {
  static readonly path = '/board';

  readonly addInventoryItemCard: Locator;

  constructor(private readonly page: Page) {
    this.addInventoryItemCard = page.getByTestId('add-inventory-item-card');
  }

  static async navigate(page: Page): Promise<BoardSectionPage> {
    await navigateTo(page, this.path);
    return new BoardSectionPage(page);
  }

  readonly addInventoryItem = async (): Promise<AddInventoryItemPage> => {
    await this.addInventoryItemCard.getByRole('link').click();
    return new AddInventoryItemPage(this.page);
  };
}
