import type { infer as ZodInfer } from 'zod';

import { amountSchema } from '#shared/types/common';

declare const _depositFeeBrand: unique symbol;
const depositFeeSchema = amountSchema.brand<typeof _depositFeeBrand>();
export type DepositFee = ZodInfer<typeof depositFeeSchema>;
export const createDepositFee = (n: number): DepositFee =>
  depositFeeSchema.parse(n);
