import * as z from 'zod';

declare const _rentalMemberNameBrand: unique symbol;
export const rentalMemberNameSchema = z
  .string()
  .nonempty()
  .brand<typeof _rentalMemberNameBrand>();

export type RentalMemberName = z.infer<typeof rentalMemberNameSchema>;

export const createRentalMemberName = (value: string): RentalMemberName =>
  rentalMemberNameSchema.parse(value);
