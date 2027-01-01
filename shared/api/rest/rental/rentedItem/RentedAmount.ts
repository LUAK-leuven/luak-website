import type * as z from 'zod';

import { amountSchema } from '#shared/types/common';

declare const _rentedAmountBrand: unique symbol;
export const rentedAmountSchema =
  amountSchema.brand<typeof _rentedAmountBrand>();
export type RentedAmount = z.infer<typeof rentedAmountSchema>;
export const createRentedAmount = (n: number): RentedAmount =>
  rentedAmountSchema.parse(n);
