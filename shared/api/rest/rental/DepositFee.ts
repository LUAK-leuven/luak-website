import type * as z from 'zod';

import { amountSchema } from '#shared/types/common';

declare const _depositFeeBrand: unique symbol;
export const depositFeeSchema = amountSchema.brand<typeof _depositFeeBrand>();
export type DepositFee = z.infer<typeof depositFeeSchema>;
export const createDepositFee = (n: number): DepositFee =>
  depositFeeSchema.parse(n);
