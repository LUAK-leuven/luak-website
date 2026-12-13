import { expect, type Locator, type Page } from '@playwright/test';

import type { TopoId } from '#shared/api/rest/topo';
import { navigateTo } from '#test/e2e/fixtures';

export class TopoDetailsPage {
  private readonly page: Page;

  static readonly path = (topoId: TopoId) => `/topos/${topoId}/`;

  private readonly title: Locator;
  private readonly authors: Locator;
  private readonly details: Locator;
  private readonly typesOfClimbing: Locator;
  private readonly countries: Locator;
  private readonly condition: Locator;
  private readonly amount: Locator;
  private readonly languages: Locator;
  private readonly placeInLibrary: Locator;
  private readonly tags: Locator;
  private readonly yearPublished: Locator;

  constructor(page: Page) {
    this.page = page;

    this.title = page.getByTestId('title');
    this.authors = page.getByTestId('authors');
    this.details = page.getByTestId('details');
    this.typesOfClimbing = page.getByTestId('types-of-climbing');
    this.countries = page.getByTestId('countries');
    this.condition = page.getByTestId('condition');
    this.amount = page.getByTestId('amount');
    this.languages = page.getByTestId('languages');
    this.placeInLibrary = page.getByTestId('place-in-library');
    this.tags = page.getByTestId('tags');
    this.yearPublished = page.getByTestId('year-published');
  }

  static readonly navigate = async (page: Page, topoId: TopoId) => {
    const topoDetailsPage = new TopoDetailsPage(page);
    await topoDetailsPage.navigate(topoId);
    return topoDetailsPage;
  };

  readonly navigate = async (topoId: TopoId) => {
    await navigateTo(this.page, TopoDetailsPage.path(topoId));
  };

  readonly expectAmount = async (value: number) => {
    await expect(this.amount).toHaveText(value.toFixed());
  };

  readonly expectFields = async (
    fields: Partial<{
      title: string;
      authors: string;
      details: string;
      typesOfClimbing: string;
      countries: string;
      condition: string;
      languages: string;
      placeInLibrary: string;
      tags: string;
      yearPublished: number;
      amount: number;
    }>,
  ) => {
    if (fields.title !== undefined) {
      await expect(this.title).toHaveText(fields.title);
    }
    if (fields.authors !== undefined) {
      await expect(this.authors).toHaveText(fields.authors);
    }
    if (fields.details !== undefined) {
      await expect(this.details).toHaveText(fields.details);
    }
    if (fields.typesOfClimbing !== undefined) {
      await expect(this.typesOfClimbing).toHaveText(fields.typesOfClimbing);
    }
    if (fields.countries !== undefined) {
      await expect(this.countries).toHaveText(fields.countries);
    }
    if (fields.condition !== undefined) {
      await expect(this.condition).toHaveText(fields.condition);
    }
    if (fields.languages !== undefined) {
      await expect(this.languages).toHaveText(fields.languages);
    }
    if (fields.placeInLibrary !== undefined) {
      await expect(this.placeInLibrary).toHaveText(fields.placeInLibrary);
    }
    if (fields.tags !== undefined) {
      await expect(this.tags).toHaveText(fields.tags);
    }
    if (fields.yearPublished !== undefined) {
      await expect(this.yearPublished).toHaveText(
        fields.yearPublished.toFixed(),
      );
    }
    if (fields.amount !== undefined) {
      await this.expectAmount(fields.amount);
    }
  };
}
