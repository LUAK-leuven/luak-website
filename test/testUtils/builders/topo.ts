import { createTotalAmount } from '#shared/api/rest/inventory';
import {
  createRentalItemId,
  type RentalItemId,
} from '#shared/api/rest/rental/rentalItem';
import {
  createAuthor,
  createClimbingType,
  createCountry,
  createDetails,
  createLanguage,
  createPlaceInLibrary,
  createTag,
  createTitle,
  createTopoId,
  createYearPublished,
  type NewTopoForExistingRentalItem,
  newTopoForExistingRentalItemSchema,
  type NewTopoWithNewRentalItem,
  newTopoWithNewRentalItemSchema,
  TopoCondition,
  type TopoDetails,
  type TopoId,
} from '#shared/api/rest/topo';

export const aRandomTopoId = (): TopoId => createTopoId(crypto.randomUUID());

export const aTopo = (args: Partial<TopoDetails> = {}): TopoDetails => {
  const defaultTopoRecord: TopoDetails = {
    authors: [createAuthor('Marc Bott')],
    condition: undefined,
    countries: [createCountry('Belgium')],
    id: createTopoId(crypto.randomUUID()),
    placeInLibrary: createPlaceInLibrary('France'),
    tags: [createTag('Freyr')],
    title: createTitle('Freyr'),
    typesOfClimbing: [
      createClimbingType('Sport climbing'),
      createClimbingType('Multipitch'),
    ],
    yearPublished: createYearPublished(2022),
    details: createDetails('The epicenter of the universe'),
    languages: [createLanguage('French'), createLanguage('Dutch')],
    amount: createTotalAmount(1),
  };
  return {
    ...defaultTopoRecord,
    ...args,
  };
};

export const aNewTopoForExistingRentalItem = (
  args: Partial<{
    rentalItemId: RentalItemId;
    title: string;
    authors: string[];
    countries: string[];
    yearPublished: number | undefined;
    condition: NonNullable<TopoCondition>;
    typesOfClimbing: string[];
    tags: string[];
    placeInLibrary: string;
    details: string | undefined;
    languages: string[];
  }> = {},
): NewTopoForExistingRentalItem => {
  const rentalItemId =
    'rentalItemId' in args
      ? args.rentalItemId
      : createRentalItemId(crypto.randomUUID());
  const title = 'title' in args ? args.title : 'Freyr';
  const authors = 'authors' in args ? args.authors : ['Marc Bott', 'CAB'];
  const countries = 'countries' in args ? args.countries : ['Belgium'];
  const yearPublished = 'yearPublished' in args ? args.yearPublished : 2022;
  const condition = 'condition' in args ? args.condition : TopoCondition.good;
  const typesOfClimbing =
    'typesOfClimbing' in args
      ? args.typesOfClimbing
      : ['Sport climbing', 'Multipitch'];
  const tags = 'tags' in args ? args.tags : ['Freyr'];
  const placeInLibrary =
    'placeInLibrary' in args ? args.placeInLibrary : 'France';
  const details =
    'details' in args ? args.details : 'The epicenter of the universe';
  const languages = 'languages' in args ? args.languages : ['French', 'Dutch'];

  return newTopoForExistingRentalItemSchema.parse({
    rentalItemId,
    title,
    authors,
    countries,
    yearPublished,
    condition,
    typesOfClimbing,
    tags,
    placeInLibrary,
    details,
    languages,
  });
};

export const aNewTopoWithNewRentalItem = (
  args: Partial<{
    title: string;
    authors: string[];
    countries: string[];
    yearPublished: number | undefined;
    condition: NonNullable<TopoCondition>;
    typesOfClimbing: string[];
    tags: string[];
    placeInLibrary: string;
    details: string | undefined;
    languages: string[];
  }> = {},
): NewTopoWithNewRentalItem => {
  const title = 'title' in args ? args.title : 'Freyr';
  const authors = 'authors' in args ? args.authors : ['Marc Bott', 'CAB'];
  const countries = 'countries' in args ? args.countries : ['Belgium'];
  const yearPublished = 'yearPublished' in args ? args.yearPublished : 2022;
  const condition = 'condition' in args ? args.condition : TopoCondition.good;
  const typesOfClimbing =
    'typesOfClimbing' in args
      ? args.typesOfClimbing
      : ['Sport climbing', 'Multipitch'];
  const tags = 'tags' in args ? args.tags : ['Freyr'];
  const placeInLibrary =
    'placeInLibrary' in args ? args.placeInLibrary : 'France';
  const details =
    'details' in args ? args.details : 'The epicenter of the universe';
  const languages = 'languages' in args ? args.languages : ['French', 'Dutch'];

  return newTopoWithNewRentalItemSchema.parse({
    title,
    authors,
    countries,
    yearPublished,
    condition,
    typesOfClimbing,
    tags,
    placeInLibrary,
    details,
    languages,
  });
};
