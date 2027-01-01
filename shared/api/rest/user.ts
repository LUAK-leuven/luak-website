import type * as z from 'zod';

import { entityIdSchema } from '#shared/types/ddd';

declare const _userIdBrand: unique symbol;
export const userIdSchema = entityIdSchema<typeof _userIdBrand>();
export type UserId = z.infer<typeof userIdSchema>;
export const createUserId = (value: string) => userIdSchema.parse(value);
