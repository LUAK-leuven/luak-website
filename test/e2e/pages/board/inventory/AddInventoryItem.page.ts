import type { Locator, Page } from '@playwright/test';

export class AddInventoryItemPage {
  readonly topoNewOrExistingDescription: Locator;
  readonly newTopoForm: Locator;

  private readonly titleField: Locator;
  private readonly publicationYearField: Locator;
  private readonly authorsField: Locator;
  private readonly countriesField: Locator;
  private readonly topoConditionField: Locator;
  private readonly typesOfClimbingField: Locator;
  private readonly tagsField: Locator;
  private readonly placeInLibraryField: Locator;
  private readonly detailsField: Locator;
  private readonly languagesField: Locator;

  constructor(private readonly page: Page) {
    this.topoNewOrExistingDescription = page.getByTestId(
      'topo-new-or-existing-description',
    );
    this.newTopoForm = page.getByTestId('new-topo-form');

    this.titleField = this.newTopoForm.getByTestId('title');
    this.publicationYearField = this.newTopoForm.getByTestId('year-published');
    this.authorsField = this.newTopoForm.getByTestId('authors');
    this.countriesField = this.newTopoForm.getByTestId('countries');
    this.topoConditionField = this.newTopoForm.getByTestId('topo-condition');
    this.typesOfClimbingField = this.newTopoForm.getByTestId('typesOfClimbing');
    this.tagsField = this.newTopoForm.getByTestId('tags');
    this.placeInLibraryField = this.newTopoForm.getByTestId('place-in-library');
    this.detailsField = this.newTopoForm.getByTestId('details');
    this.languagesField = this.newTopoForm.getByTestId('languages');
  }

  readonly chooseItemType = async (
    itemType: 'topo' | 'gear',
  ): Promise<void> => {
    await this.page.getByRole('button', { name: itemType }).click();
  };

  readonly selectTopoNewOrExisting = async (
    choice: 'Existing copy' | 'New topo',
  ): Promise<void> => {
    await this.page.getByRole('button', { name: choice }).click();
  };

  readonly fillNewTopoForm = async (
    args: Partial<{
      title: string;
      publicationYear: number;
      authors: string[];
      countries: string[];
      topoCondition: string;
      typesOfClimbing: string[];
      tags: string[];
      placeInLibrary: string;
      details: string;
      languages: string[];
    }> = {},
  ): Promise<void> => {
    if (args.title !== undefined)
      await this.titleField.getByRole('textbox').fill(args.title);

    if (args.publicationYear !== undefined)
      await this.publicationYearField
        .getByRole('spinbutton')
        .fill(args.publicationYear.toString());

    if (args.authors !== undefined)
      await this.fillArrayInput(this.authorsField, '', args.authors);

    if (args.countries !== undefined)
      await this.fillArrayInput(this.countriesField, '', args.countries);

    if (args.topoCondition !== undefined)
      await this.topoConditionField
        .getByRole('combobox')
        .selectOption(args.topoCondition);

    if (args.typesOfClimbing !== undefined)
      await this.fillArrayInput(
        this.typesOfClimbingField,
        '',
        args.typesOfClimbing,
      );

    if (args.tags !== undefined)
      await this.fillArrayInput(this.tagsField, '', args.tags);

    if (args.placeInLibrary !== undefined)
      await this.placeInLibraryField
        .getByRole('combobox')
        .selectOption(args.placeInLibrary);

    if (args.details !== undefined)
      await this.detailsField.getByRole('textbox').fill(args.details);

    if (args.languages !== undefined)
      await this.fillArrayInput(this.languagesField, '', args.languages);
  };

  private readonly fillArrayInput = async (
    arrayInput: Locator,
    placeholder: string,
    values: string[],
  ) => {
    for (const value of values) {
      await arrayInput.getByRole('textbox').fill(value);
      await this.page
        .getByTestId(`searchable-select-options-${placeholder}`)
        .getByRole('button', { name: value })
        .click();
    }
  };

  readonly submit = async (): Promise<void> => {
    await this.page.getByRole('button', { name: 'Submit' }).click();
  };
}
