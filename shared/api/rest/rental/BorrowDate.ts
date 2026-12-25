import type * as z from 'zod';

import { dateSchema } from '#shared/types/common';

declare const _borrowDateBrand: unique symbol;
const borrowDateSchema = dateSchema.brand<typeof _borrowDateBrand>();
export type BorrowDate = z.infer<typeof borrowDateSchema>;
export const createBorrowDate = (value: string): BorrowDate =>
  borrowDateSchema.parse(value);
