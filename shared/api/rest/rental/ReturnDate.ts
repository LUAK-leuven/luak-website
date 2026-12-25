import type { infer as ZodInfer } from 'zod';

import { dateSchema } from '#shared/types/common';

declare const _returnDateBrand: unique symbol;
const returnDateSchema = dateSchema.brand<typeof _returnDateBrand>();
export type ReturnDate = ZodInfer<typeof returnDateSchema>;
export const createReturnDate = (value: string): ReturnDate =>
  returnDateSchema.parse(value);
