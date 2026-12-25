import { type infer as ZodInfer, string as zodString } from 'zod';

declare const _rentalMemberNameBrand: unique symbol;
const rentalMemberNameSchema = zodString()
  .nonempty()
  .brand<typeof _rentalMemberNameBrand>();
export type RentalMemberName = ZodInfer<typeof rentalMemberNameSchema>;
export const createRentalMemberName = (value: string): RentalMemberName =>
  rentalMemberNameSchema.parse(value);
