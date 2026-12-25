import type { infer as ZodInfer } from 'zod';

import { amountSchema } from '#shared/types/common';

declare const _returnedAmountBrand: unique symbol;
const returnedAmountSchema = amountSchema.brand<typeof _returnedAmountBrand>();
export type ReturnedAmount = ZodInfer<typeof returnedAmountSchema>;
export const createReturnedAmount = (n: number): ReturnedAmount =>
  returnedAmountSchema.parse(n);
