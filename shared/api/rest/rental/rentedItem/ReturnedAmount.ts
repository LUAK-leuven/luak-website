import type * as z from 'zod';

import { amountSchema } from '#shared/types/common';

declare const _returnedAmountBrand: unique symbol;
const returnedAmountSchema = amountSchema.brand<typeof _returnedAmountBrand>();
export type ReturnedAmount = z.infer<typeof returnedAmountSchema>;
export const createReturnedAmount = (n: number): ReturnedAmount =>
  returnedAmountSchema.parse(n);
