import {
  type infer as ZodInfer,
  literal as zodLiteral,
  number as zodNumber,
  object as zodObject,
  string as zodString,
  undefined as zodUndefined,
  union as zodUnion,
} from 'zod';

import type {
  AvailableAmount,
  OutstandingAmount,
} from '#shared/api/rest/availability';
import type {
  InitialAmount,
  InventoryItemEvent,
  TotalAmount as InventoryItemTotalAmount,
} from '#shared/api/rest/inventory';
import type { DepositFee } from '#shared/api/rest/rental/DepositFee';
import type { RentalId } from '#shared/api/rest/rental/rental';
import type { RentalMemberName } from '#shared/api/rest/rental/RentalMemberName';
import {
  type RentalItemId,
  rentalItemIdSchema,
  type RentalItemName,
  type TotalAmount as RentalItemTotalAmount,
} from '#shared/api/rest/rentalItem';
import { amountSchema, dateSchema } from '#shared/types/common';
import { entityIdSchema } from '#shared/types/ddd';

declare const _gearItemIdBrand: unique symbol;
export const gearItemIdSchema =
  rentalItemIdSchema.brand<typeof _gearItemIdBrand>();
export type GearItemId = ZodInfer<typeof gearItemIdSchema>;
export const createGearItemId = (value: string) =>
  gearItemIdSchema.parse(value);

declare const _gearInventoryIdBrand: unique symbol;
export const gearInventoryIdSchema =
  entityIdSchema<typeof _gearInventoryIdBrand>();
export type GearInventoryId = ZodInfer<typeof gearInventoryIdSchema>;
export const createGearInventoryId = (value: string) =>
  gearInventoryIdSchema.parse(value);

export type GearInventoryDetails = {
  id: GearItemId;
  name: RentalItemName;
  depositFee: DepositFee;
  totalAmount: RentalItemTotalAmount;
  availableAmount: AvailableAmount;
  inventory: {
    id: GearInventoryId;
    productionDate: ProductionDate | undefined;
    purchaseDate: PurchaseDate | undefined;
    retirementDate: RetirementDate;
    lifespan: LifeSpanInYears;
    details: Details;
    initialAmount: InitialAmount;
    totalAmount: InventoryItemTotalAmount;
    events: InventoryItemEvent[];
    isArchived: boolean;
  }[];
  rentals: RentalForItem[];
};

export type RentalForItem = {
  id: RentalId;
  rentedAmount: OutstandingAmount;
  memberName: RentalMemberName;
};

declare const _gearDetailsBrand: unique symbol;
const detailsSchema = zodString().brand<typeof _gearDetailsBrand>();
export type Details = ZodInfer<typeof detailsSchema>;
export const createDetails = (value: string): Details =>
  detailsSchema.parse(value);

declare const _lifeSpanInYearsBrand: unique symbol;
const infiniteLifeSpanValue = 'infinite';
const lifeSpanInYearsSchema = zodUnion([
  zodNumber().int().min(1),
  zodLiteral(infiniteLifeSpanValue),
]).brand<typeof _lifeSpanInYearsBrand>();
export type LifeSpanInYears = ZodInfer<typeof lifeSpanInYearsSchema>;
export const createLifeSpanInYears = (
  value: number | typeof infiniteLifeSpanValue,
): LifeSpanInYears => lifeSpanInYearsSchema.parse(value);

export const LifeSpanInYears = {
  Infinite: infiniteLifeSpanValue,
} as const;

const retirementDateMissingInfo = 'missing info';
const retirementDateInfinite = 'infinite';
declare const _retirementDateBrand: unique symbol;
const retirementDateSchema = zodUnion([
  dateSchema,
  zodLiteral(retirementDateMissingInfo),
  zodLiteral(retirementDateInfinite),
]).brand<typeof _retirementDateBrand>();
export type RetirementDate = ZodInfer<typeof retirementDateSchema>;
export const createRetirementDate = (value: string): RetirementDate =>
  retirementDateSchema.parse(value);

export const RetirementDate = {
  MissingInfo: createRetirementDate(retirementDateMissingInfo),
  Infinite: createRetirementDate(retirementDateInfinite),
};

declare const _productionDateBrand: unique symbol;
const productionDateSchema = dateSchema.brand<typeof _productionDateBrand>();
export type ProductionDate = ZodInfer<typeof productionDateSchema>;
export const createProductionDate = (value: string): ProductionDate =>
  productionDateSchema.parse(value);

declare const _purchaseDateBrand: unique symbol;
const purchaseDateSchema = dateSchema.brand<typeof _purchaseDateBrand>();
export type PurchaseDate = ZodInfer<typeof purchaseDateSchema>;
export const createPurchaseDate = (value: string): PurchaseDate =>
  purchaseDateSchema.parse(value);

export type GearRetirementInfo = {
  id: GearInventoryId;
  name: RentalItemName;
  amount: InventoryItemTotalAmount;
  retirementDate: RetirementDate;
  rentalItemId: RentalItemId;
};

export const unsavedGearItemSchema = zodObject({
  rentalItemId: rentalItemIdSchema,
  details: detailsSchema,
  purchaseDate: purchaseDateSchema,
  productionDate: productionDateSchema.or(zodUndefined()),
  amount: amountSchema,
  lifeSpan: lifeSpanInYearsSchema,
});
export type UnsavedGearItem = ZodInfer<typeof unsavedGearItemSchema>;
