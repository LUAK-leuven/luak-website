import type { Dayjs } from 'dayjs';
import type * as z from 'zod';

import { dateSchema } from '#shared/types/common';

declare const _borrowDateBrand: unique symbol;
export const borrowDateSchema = dateSchema.brand<typeof _borrowDateBrand>();

export type BorrowDate = z.infer<typeof borrowDateSchema>;

export const createBorrowDate = (value: string | Dayjs): BorrowDate => {
  if (typeof value === 'string') return borrowDateSchema.parse(value);
  else return borrowDateSchema.parse(value.format('YYYY-MM-DD'));
};
