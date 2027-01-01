import type * as z from 'zod';

import type { BorrowDate } from '#shared/api/rest/rental/BorrowDate';
import type { ContactInfo } from '#shared/api/rest/rental/ContactInfo';
import type { DepositFee } from '#shared/api/rest/rental/DepositFee';
import type { RentalMemberName } from '#shared/api/rest/rental/RentalMemberName';
import type { RentalStatus } from '#shared/api/rest/rental/RentalStatus';
import type { RentedAmount } from '#shared/api/rest/rental/rentedItem/RentedAmount';
import type { ReturnDate } from '#shared/api/rest/rental/ReturnDate';
import type { RentalItemId } from '#shared/api/rest/rentalItem';
import type { UserId } from '#shared/api/rest/user';
import { entityIdSchema } from '#shared/types/ddd';

declare const _rentalIdBrand: unique symbol;
export const rentalIdSchema = entityIdSchema<typeof _rentalIdBrand>();
export type RentalId = z.infer<typeof rentalIdSchema>;
export const createRentalId = (value: string) => rentalIdSchema.parse(value);

export type RentalSummary = {
  readonly id: RentalId;
  readonly memberName: RentalMemberName;
  readonly status: RentalStatus;
  readonly borrowDate: BorrowDate;
  readonly returnDate: ReturnDate;
};

export type UnsavedRental = {
  readonly boardMemberId: UserId;
  readonly dateBorrow: BorrowDate;
  readonly dateReturn: ReturnDate;
  readonly depositFee: DepositFee;
  readonly paymentMethod: PaymentMethod;
  readonly comments: string;
  readonly memberId: UserId | undefined;
  readonly contactInfo: ContactInfo | undefined;
  readonly rentedItems: (readonly [RentalItemId, RentedAmount])[];
};
