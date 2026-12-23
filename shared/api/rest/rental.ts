import * as z from 'zod';

import { amountSchema, dateSchema } from '#shared/types/common';
import { entityIdSchema } from '#shared/types/ddd';

declare const _depositFeeBrand: unique symbol;
const depositFeeSchema = amountSchema.brand<typeof _depositFeeBrand>();
export type DepositFee = z.infer<typeof depositFeeSchema>;
export const createDepositFee = (n: number): DepositFee =>
  depositFeeSchema.parse(n);

declare const _rentalMemberNameBrand: unique symbol;
const rentalMemberNameSchema = z
  .string()
  .nonempty()
  .brand<typeof _rentalMemberNameBrand>();
export type RentalMemberName = z.infer<typeof rentalMemberNameSchema>;
export const createRentalMemberName = (value: string): RentalMemberName =>
  rentalMemberNameSchema.parse(value);

declare const _rentalIdBrand: unique symbol;
export const rentalIdSchema = entityIdSchema<typeof _rentalIdBrand>();
export type RentalId = z.infer<typeof rentalIdSchema>;
export const createRentalId = (value: string) => rentalIdSchema.parse(value);

const rentalStatusValues = [
  'reserved',
  'notReturned',
  'partiallyReturned',
  'returned',
] as const;
declare const _rentalStatusBrand: unique symbol;
const rentalStatusSchema = z
  .literal(rentalStatusValues)
  .brand<typeof _rentalStatusBrand>();
export type RentalStatus = z.infer<typeof rentalStatusSchema>;

const asRentalStatus = <T extends (typeof rentalStatusValues)[number]>(
  value: T,
): T & z.$brand<typeof _rentalStatusBrand> =>
  // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
  rentalStatusSchema.parse(value) as T & z.$brand<typeof _rentalStatusBrand>;

export const RentalStatus = {
  reserved: asRentalStatus('reserved'),
  notReturned: asRentalStatus('notReturned'),
  partiallyReturned: asRentalStatus('partiallyReturned'),
  returned: asRentalStatus('returned'),
} as const;

declare const _borrowDateBrand: unique symbol;
const borrowDateSchema = dateSchema.brand<typeof _borrowDateBrand>();
export type BorrowDate = z.infer<typeof borrowDateSchema>;
export const createBorrowDate = (value: string): BorrowDate =>
  borrowDateSchema.parse(value);

declare const _returnDateBrand: unique symbol;
const returnDateSchema = dateSchema.brand<typeof _returnDateBrand>();
export type ReturnDate = z.infer<typeof returnDateSchema>;
export const createReturnDate = (value: string): ReturnDate =>
  returnDateSchema.parse(value);

export type RentalSummary = {
  id: RentalId;
  memberName: RentalMemberName;
  status: RentalStatus;
  borrowDate: BorrowDate;
  returnDate: ReturnDate;
};
