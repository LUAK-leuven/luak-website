import { type infer as ZodInfer, number as zodNumber } from 'zod';

import type { DepositFee } from '#shared/api/rest/rental/DepositFee';
import type {
  RentalItemId,
  RentalItemName,
  TotalAmount,
} from '#shared/api/rest/rentalItem';
import { amountSchema } from '#shared/types/common';

declare const _availableAmountBrand: unique symbol;
const availableAmountSchema = zodNumber()
  .int()
  .brand<typeof _availableAmountBrand>();
export type AvailableAmount = ZodInfer<typeof availableAmountSchema>;
export const createAvailableAmount = (n: number): AvailableAmount =>
  availableAmountSchema.parse(n);

export type RentalItemWithAvailability = {
  id: RentalItemId;
  name: RentalItemName;
  depositFee: DepositFee;
  availableAmount: AvailableAmount;
  totalAmount: TotalAmount;
};

declare const _outstandingAmountBrand: unique symbol;
const outstandingAmountSchema =
  amountSchema.brand<typeof _outstandingAmountBrand>();
export type OutstandingAmount = ZodInfer<typeof outstandingAmountSchema>;
export const createOutstandingAmount = (n: number): OutstandingAmount =>
  outstandingAmountSchema.parse(n);
