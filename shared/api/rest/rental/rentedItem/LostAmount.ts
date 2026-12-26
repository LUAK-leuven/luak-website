import type * as z from 'zod';

import { amountSchema } from '#shared/types/common';

declare const _lostAmountBrand: unique symbol;
const lostAmountSchema = amountSchema.brand<typeof _lostAmountBrand>();
export type LostAmount = z.infer<typeof lostAmountSchema>;
export const createLostAmount = (n: number): LostAmount =>
  lostAmountSchema.parse(n);
