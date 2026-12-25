import type { infer as ZodInfer } from 'zod';

import { dateSchema } from '#shared/types/common';

declare const _borrowDateBrand: unique symbol;
const borrowDateSchema = dateSchema.brand<typeof _borrowDateBrand>();
export type BorrowDate = ZodInfer<typeof borrowDateSchema>;
export const createBorrowDate = (value: string): BorrowDate =>
  borrowDateSchema.parse(value);
