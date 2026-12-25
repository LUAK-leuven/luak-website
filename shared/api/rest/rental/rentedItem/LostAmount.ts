import type { infer as ZodInfer } from 'zod';

import { amountSchema } from '#shared/types/common';

declare const _lostAmountBrand: unique symbol;
const lostAmountSchema = amountSchema.brand<typeof _lostAmountBrand>();
export type LostAmount = ZodInfer<typeof lostAmountSchema>;
export const createLostAmount = (n: number): LostAmount =>
  lostAmountSchema.parse(n);
