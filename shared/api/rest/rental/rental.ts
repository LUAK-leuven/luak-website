import type { infer as ZodInfer } from 'zod';

import type { BorrowDate } from '#shared/api/rest/rental/BorrowDate';
import type { RentalMemberName } from '#shared/api/rest/rental/RentalMemberName';
import type { RentalStatus } from '#shared/api/rest/rental/RentalStatus';
import type { ReturnDate } from '#shared/api/rest/rental/ReturnDate';
import { entityIdSchema } from '#shared/types/ddd';

declare const _rentalIdBrand: unique symbol;
export const rentalIdSchema = entityIdSchema<typeof _rentalIdBrand>();
export type RentalId = ZodInfer<typeof rentalIdSchema>;
export const createRentalId = (value: string) => rentalIdSchema.parse(value);

export type RentalSummary = {
  id: RentalId;
  memberName: RentalMemberName;
  status: RentalStatus;
  borrowDate: BorrowDate;
  returnDate: ReturnDate;
};
