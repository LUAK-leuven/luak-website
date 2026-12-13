import type { Locator, Page } from '@playwright/test';
import dayjs from 'dayjs';

import type { RentalItemId } from '#shared/api/rest/rental/rentalItem';
import { navigateTo } from '#test/e2e/fixtures';
import type { StepId } from '~/utils/board/inventory/add-new-item/Step';

export class AddInventoryItemPage {
  static readonly path = '/board/inventory/add-new-item';

  constructor(private readonly page: Page) {}

  readonly chooseGear = async () => {
    await this.page.getByRole('button', { name: 'gear' }).click();
    return new GearNewOrExisting(this.page);
  };

  readonly chooseTopo = async () => {
    await this.page.getByRole('button', { name: 'topo' }).click();
    return new TopoNewOrExisting(this.page);
  };

  navigateToStep(step: 'NewTopo'): Promise<NewTopo>;
  navigateToStep(
    step: 'NewGear',
    rentalItemId: RentalItemId,
  ): Promise<NewGearStep>;
  async navigateToStep(step: StepId, rentalItemId?: RentalItemId) {
    let url = `${AddInventoryItemPage.path}?step=${step}`;
    if (rentalItemId !== undefined) {
      url += `&rentalItemId=${rentalItemId}`;
    }
    await navigateTo(this.page, url);

    switch (step) {
      case 'NewTopo':
        return new NewTopo(this.page);
      case 'NewGear':
        return new NewGearStep(this.page);
      default:
        return;
    }
  }
}

class TopoNewOrExisting {
  readonly description: Locator;

  constructor(private readonly page: Page) {
    this.description = page.getByTestId('topo-new-or-existing-description');
  }

  readonly chooseNewTopo = async () => {
    await this.page.getByRole('button', { name: 'New topo' }).click();
    return new NewTopo(this.page);
  };

  readonly chooseExisting = async () => {
    await this.page.getByRole('button', { name: 'Existing copy' }).click();
  };
}

export class NewTopo {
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

class GearNewOrExisting {
  readonly description;

  constructor(private readonly page: Page) {
    const thisStep = page.getByTestId('GearNewOrExisting');

    this.description = thisStep.getByTestId('description');
  }

  async selectExisting(): Promise<SelectExistingRentalItem> {
    await this.page.getByRole('button', { name: 'Select existing' }).click();
    return new SelectExistingRentalItem(this.page);
  }
}

class SelectExistingRentalItem {
  private readonly selectInput: Locator;

  constructor(private readonly page: Page) {
    const thisStep = page.getByTestId('SelectExistingRentalItem');

    this.selectInput = thisStep.getByTestId('searchable-select-input-field');
  }

  readonly select = async (rentalItemName: string) => {
    await selectSearchable({
      page: this.page,
      inputLocator: this.selectInput,
      placeholder: 'Search ...',
      value: rentalItemName,
    });
  };

  readonly next = async (): Promise<NewGearStep> => {
    await this.page.getByRole('button', { name: 'Next' }).click();
    return new NewGearStep(this.page);
  };
}

export class NewGearStep {
  readonly itemName: Locator;

  private readonly descriptionField: Locator;
  private readonly quantityField: Locator;
  private readonly purchaseDateField: Locator;
  private readonly productionDateField: Locator;
  private readonly lifeSpanField: Locator;

  private readonly submitButton: Locator;

  constructor(private readonly page: Page) {
    const thisStep = page.getByTestId('NewGear');

    this.itemName = thisStep.getByTestId('item-name');

    this.descriptionField = thisStep
      .getByTestId('description')
      .getByRole('textbox');
    this.quantityField = thisStep
      .getByTestId('quantity')
      .getByRole('spinbutton');
    this.purchaseDateField = thisStep.getByTestId('purchase-date');
    this.productionDateField = thisStep.getByTestId('production-date');
    this.lifeSpanField = thisStep
      .getByTestId('lifespan')
      .getByRole('spinbutton');

    this.submitButton = thisStep.getByRole('button', { name: 'Submit' });
  }

  readonly fillForm = async (
    args: Partial<{
      description: string;
      quantity: number;
      purchaseDate: [number, number];
      productionDate: [number, number];
      lifeSpan: number;
    }>,
  ) => {
    if (args.description !== undefined) {
      await this.descriptionField.fill(args.description);
    }
    if (args.quantity !== undefined) {
      await this.quantityField.fill(args.quantity.toString());
    }
    if (args.purchaseDate !== undefined) {
      const [year, month] = args.purchaseDate;
      await this.purchaseDateField
        .getByRole('combobox')
        .selectOption(this.monthText(month));
      await this.purchaseDateField.getByRole('spinbutton').fill(year.toFixed());
    }
    if (args.productionDate !== undefined) {
      const [year, month] = args.productionDate;
      await this.productionDateField
        .getByRole('combobox')
        .selectOption(this.monthText(month));
      await this.productionDateField
        .getByRole('spinbutton')
        .fill(year.toFixed());
    }
    if (args.lifeSpan !== undefined) {
      await this.lifeSpanField.fill(args.lifeSpan.toString());
    }
  };

  readonly submit = async () => {
    await this.submitButton.click();
  };

  private readonly monthText = (month: number) =>
    dayjs()
      .startOf('year')
      .month(month - 1)
      .format('MMMM');
}

const selectSearchable = async (args: {
  page: Page;
  inputLocator?: Locator;
  placeholder: string;
  value: string;
}) => {
  const inputLocator = args.inputLocator ?? args.page;
  await inputLocator.getByRole('textbox').fill(args.value);
  await args.page
    .getByTestId(`searchable-select-options-${args.placeholder}`)
    .getByRole('button', { name: args.value })
    .click();
};
