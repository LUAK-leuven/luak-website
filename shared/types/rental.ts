import { createBorrowDate } from '#shared/api/rest/rental/BorrowDate';
import type { ContactInfo } from '#shared/api/rest/rental/ContactInfo';
import type { DepositFee } from '#shared/api/rest/rental/DepositFee';
import type { RentalId, UnsavedRental } from '#shared/api/rest/rental/rental';
import { createRentedAmount } from '#shared/api/rest/rental/rentedItem/RentedAmount';
import { createReturnDate } from '#shared/api/rest/rental/ReturnDate';
import type { RentalItemId } from '#shared/api/rest/rentalItem';
import type { UserId } from '#shared/api/rest/user';

export type PaymentMethod = 'cash' | 'transfer';

export type UnsavedRental_Deprecated = {
  boardMemberId: UserId;
  dateBorrow: string;
  dateReturn: string;
  depositFee: DepositFee;
  paymentMethod: PaymentMethod;
  comments: string | undefined;
  memberId: UserId | undefined;
  contactInfo: ContactInfo | undefined;
  gear: Partial<Record<RentalItemId, number>>;
  topos: Partial<Record<RentalItemId, number>>;
};

export const toUnsavedRental = (
  args: UnsavedRental_Deprecated,
): UnsavedRental => ({
  boardMemberId: args.boardMemberId,
  dateBorrow: createBorrowDate(args.dateBorrow),
  dateReturn: createReturnDate(args.dateReturn),
  depositFee: args.depositFee,
  paymentMethod: args.paymentMethod,
  comments: args.comments ?? '',
  memberId: args.memberId,
  contactInfo: args.contactInfo,
  rentedItems: mapRentedItems(args.gear).concat(mapRentedItems(args.topos)),
});

const mapRentedItems = (
  items: UnsavedRental_Deprecated['gear' | 'topos'],
): UnsavedRental['rentedItems'] =>
  entries(items).flatMap(([id, amount]) => {
    if (amount === undefined) return [];
    else return [[id, createRentedAmount(amount)]];
  });

export type RentalUpdate = {
  id: RentalId;
  dateReturn: string;
  gear: { id: RentalItemId; returned_amount: number }[];
  topos: { id: RentalItemId; returned_amount: number }[];
  depositReturned: boolean;
  comments: string | undefined;
};

export type ComputedRentalStatus =
  'returned' | 'partially_returned' | 'not_returned';
