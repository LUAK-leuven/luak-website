import type { infer as ZodInfer } from 'zod';

import { amountSchema } from '#shared/types/common';

declare const _rentedAmountBrand: unique symbol;
const rentedAmountSchema = amountSchema.brand<typeof _rentedAmountBrand>();
export type RentedAmount = ZodInfer<typeof rentedAmountSchema>;
export const createRentedAmount = (n: number): RentedAmount =>
  rentedAmountSchema.parse(n);
