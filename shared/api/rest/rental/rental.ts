import type * as z from 'zod';

import type { BorrowDate } from '#shared/api/rest/rental/BorrowDate';
import type { ContactInfo } from '#shared/api/rest/rental/ContactInfo';
import type { DepositFee } from '#shared/api/rest/rental/DepositFee';
import type { RentalMemberName } from '#shared/api/rest/rental/RentalMemberName';
import type { RentalStatus } from '#shared/api/rest/rental/RentalStatus';
import type { RentedItem } from '#shared/api/rest/rental/rentedItem/RentedItem';
import type { ReturnDate } from '#shared/api/rest/rental/ReturnDate';
import type { UserId } from '#shared/api/rest/user';
import { entityIdSchema } from '#shared/types/ddd';

declare const _rentalIdBrand: unique symbol;
export const rentalIdSchema = entityIdSchema<typeof _rentalIdBrand>();
export type RentalId = z.infer<typeof rentalIdSchema>;
export const createRentalId = (value: string) => rentalIdSchema.parse(value);

export type RentalSummary = {
  id: RentalId;
  memberName: RentalMemberName;
  status: RentalStatus;
  borrowDate: BorrowDate;
  returnDate: ReturnDate;
};

export type RentalDetails = {
  id: RentalId;
  gear: RentedItem[];
  topos: RentedItem[];
  contactInfo: ContactInfo;
  dateReturn: string;
  dateBorrow: string;
  depositReturned: boolean;
  boardMember: string;
  depositFee: DepositFee;
  paymentMethod?: PaymentMethod;
  comments: string;
  memberId: UserId | undefined;
};
