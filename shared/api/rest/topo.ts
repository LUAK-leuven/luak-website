import * as z from 'zod';

import type { TotalAmount as InventoryItemTotalAmount } from '#shared/api/rest/inventory';
import { rentalItemIdSchema } from '#shared/api/rest/rental/rentalItem';
import { yearSchema } from '#shared/types/common';
import { entityIdSchema } from '#shared/types/ddd';

declare const _topoIdBrand: unique symbol;
export const topoIdSchema = entityIdSchema<typeof _topoIdBrand>();
export type TopoId = z.infer<typeof topoIdSchema>;
export const createTopoId = (value: string): TopoId =>
  topoIdSchema.parse(value);

export type TopoDetails = {
  id: TopoId;
  title: Title;
  authors: Author[];
  condition: TopoCondition;
  countries: Country[];
  placeInLibrary: PlaceInLibrary | undefined;
  typesOfClimbing: ClimbingType[];
  details: Details | undefined;
  languages: Language[];
  tags: Tag[];
  yearPublished: YearPublished | undefined;
  amount: InventoryItemTotalAmount;
};

export type TopoLibraryItem = {
  id: TopoId;
  title: Title;
  authors: Author[];
  condition: TopoCondition;
  countries: Country[];
  placeInLibrary: PlaceInLibrary | undefined;
  typesOfClimbing: ClimbingType[];
  tags: Tag[];
  yearPublished: YearPublished | undefined;
  amount: InventoryItemTotalAmount;
};

declare const _titleBrand: unique symbol;
const titleSchema = z.string().nonempty().brand<typeof _titleBrand>();
export type Title = z.infer<typeof titleSchema>;
export const createTitle = (value: string): Title => titleSchema.parse(value);

declare const _authorBrand: unique symbol;
const authorSchema = z.string().nonempty().brand<typeof _authorBrand>();
export type Author = z.infer<typeof authorSchema>;
export const createAuthor = (value: string): Author =>
  authorSchema.parse(value);

declare const _countryBrand: unique symbol;
const countrySchema = z.string().nonempty().brand<typeof _countryBrand>();
export type Country = z.infer<typeof countrySchema>;
export const createCountry = (value: string): Country =>
  countrySchema.parse(value);

declare const _languageBrand: unique symbol;
const languageSchema = z.string().nonempty().brand<typeof _languageBrand>();
export type Language = z.infer<typeof languageSchema>;
export const createLanguage = (value: string): Language =>
  languageSchema.parse(value);

declare const _climbingTypeBrand: unique symbol;
const climbingTypeSchema = z
  .string()
  .nonempty()
  .brand<typeof _climbingTypeBrand>();
export type ClimbingType = z.infer<typeof climbingTypeSchema>;
export const createClimbingType = (value: string): ClimbingType =>
  climbingTypeSchema.parse(value);

declare const _placeInLibraryBrand: unique symbol;
const placeInLibrarySchema = z
  .string()
  .nonempty()
  .brand<typeof _placeInLibraryBrand>();
export type PlaceInLibrary = z.infer<typeof placeInLibrarySchema>;
export const createPlaceInLibrary = (value: string): PlaceInLibrary =>
  placeInLibrarySchema.parse(value);

declare const _tagBrand: unique symbol;
const tagSchema = z.string().nonempty().brand<typeof _tagBrand>();
export type Tag = z.infer<typeof tagSchema>;
export const createTag = (value: string): Tag => tagSchema.parse(value);

declare const _detailsBrand: unique symbol;
const detailsSchema = z.string().nonempty().brand<typeof _detailsBrand>();
export type Details = z.infer<typeof detailsSchema>;
export const createDetails = (value: string): Details =>
  detailsSchema.parse(value);

declare const _yearPublishedBrand: unique symbol;
const yearPublishedSchema = yearSchema.brand<typeof _yearPublishedBrand>();
export type YearPublished = z.infer<typeof yearPublishedSchema>;
export const createYearPublished = (n: number): YearPublished =>
  yearPublishedSchema.parse(n);

const topoConditionValues = [
  'asGoodAsNew',
  'good',
  'used',
  'damaged',
  'fallingApart',
] as const;
type TopoConditionValue = (typeof topoConditionValues)[number];
declare const _topoConditionBrand: unique symbol;
const topoConditionSchema = z
  .enum(topoConditionValues)
  .brand<typeof _topoConditionBrand>()
  .optional();
export type TopoCondition = z.infer<typeof topoConditionSchema>;

const asTopoCondition = <T extends TopoConditionValue>(
  value: T,
): T & z.$brand<typeof _topoConditionBrand> =>
  // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
  topoConditionSchema.parse(value) as T & z.$brand<typeof _topoConditionBrand>;

export const TopoCondition = {
  asGoodAsNew: asTopoCondition('asGoodAsNew'),
  good: asTopoCondition('good'),
  used: asTopoCondition('used'),
  damaged: asTopoCondition('damaged'),
  fallingApart: asTopoCondition('fallingApart'),
} as const;

const newTopoTopoPartialSchema = z.object({
  title: titleSchema,
  authors: authorSchema.array(),
  countries: countrySchema.array(),
  yearPublished: yearPublishedSchema,
  condition: topoConditionSchema.nonoptional(),
  typesOfClimbing: climbingTypeSchema.array().nonempty(),
  tags: tagSchema.array(),
  placeInLibrary: placeInLibrarySchema,
  details: detailsSchema.or(z.undefined()),
  languages: languageSchema.array().nonempty(),
});

export const newTopoForExistingRentalItemSchema =
  newTopoTopoPartialSchema.extend({
    rentalItemId: rentalItemIdSchema,
  });
export type NewTopoForExistingRentalItem = z.infer<
  typeof newTopoForExistingRentalItemSchema
>;

export const newTopoWithNewRentalItemSchema = newTopoTopoPartialSchema;
export type NewTopoWithNewRentalItem = z.infer<
  typeof newTopoWithNewRentalItemSchema
>;

export type ExistingTopoLibraryValues = {
  countries: Country[];
  typesOfClimbing: ClimbingType[];
  placesInLibrary: PlaceInLibrary[];
  languages: Language[];
};
