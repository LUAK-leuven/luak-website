import type * as z from 'zod';

import { dateSchema } from '#shared/types/common';

declare const _returnDateBrand: unique symbol;
export const returnDateSchema = dateSchema.brand<typeof _returnDateBrand>();
export type ReturnDate = z.infer<typeof returnDateSchema>;
export const createReturnDate = (value: string): ReturnDate =>
  returnDateSchema.parse(value);
