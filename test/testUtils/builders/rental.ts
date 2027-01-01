import { createBorrowDate } from '#shared/api/rest/rental/BorrowDate';
import { createContactInfo } from '#shared/api/rest/rental/ContactInfo';
import { createDepositFee } from '#shared/api/rest/rental/DepositFee';
import {
  createRentalId,
  type UnsavedRental,
} from '#shared/api/rest/rental/rental';
import { createReturnDate } from '#shared/api/rest/rental/ReturnDate';
import {
  createRentalItemId,
  createRentalItemName,
  RentalItemType,
} from '#shared/api/rest/rentalItem';
import type { PaymentMethod } from '#shared/types/rental';
import { randomBool, randomInt, randomOf } from '#shared/utils/utils';
import { aRandomGearItemId, aRandomUserId } from '#test/builders/ids';
import { RentalDetails, RentedItem } from '~/model/Rental';

export const aRandomRentalId = () => createRentalId(crypto.randomUUID());

export const aRandomDepositFee = () =>
  createDepositFee(randomOf([0, randomInt(1, 100)]));

export const aRandomPaymentMethod = (): PaymentMethod =>
  randomOf(['cash', 'transfer']);

export const aRandomRentalItemId = () =>
  createRentalItemId(crypto.randomUUID());

type RentalSummaryArgs = ConstructorParameters<typeof RentalDetails>[0];

export const aRentalSummary = (
  args: Partial<RentalSummaryArgs>,
): RentalDetails => {
  const defaultArgs: RentalSummaryArgs = {
    id: aRandomRentalId(),
    gear: [],
    topos: [],
    dateBorrow: '2024-01-01',
    dateReturn: '2024-01-01',
    depositFee: aRandomDepositFee(),
    depositReturned: randomBool(),
    contactInfo: createContactInfo({
      fullName: 'John Doe',
      email: 'john.doe@example.com',
      phoneNumber: undefined,
    }),
    boardMember: '',
    paymentMethod: 'cash',
    comments: '',
    memberId: undefined,
  };
  return new RentalDetails({
    ...defaultArgs,
    ...args,
  });
};

export const aRentalInput = (
  args: Partial<UnsavedRental> = {},
): UnsavedRental => {
  const defaultRental: UnsavedRental = {
    memberId: aRandomUserId(),
    contactInfo: undefined,
    boardMemberId: aRandomUserId(),
    rentedItems: [],
    dateBorrow: createBorrowDate('2024-01-01'),
    dateReturn: createReturnDate('2024-01-01'),
    depositFee: aRandomDepositFee(),
    paymentMethod: aRandomPaymentMethod(),
    comments: '',
  };
  return {
    ...defaultRental,
    ...args,
  };
};

export const aRentalItem = (
  args: Partial<ConstructorParameters<typeof RentedItem>[0]> = {},
): RentedItem => {
  const rentedAmount =
    args.rentedAmount === undefined ? randomInt(1, 10) : args.rentedAmount;
  const returnedAmount =
    args.returnedAmount === undefined
      ? randomInt(0, rentedAmount)
      : args.returnedAmount;
  const lostAmount = args.lostAmount === undefined ? 0 : args.lostAmount;

  return new RentedItem({
    id: args.id ?? aRandomGearItemId(),
    name: args.name ?? createRentalItemName('Item name'),
    rentedAmount,
    returnedAmount,
    lostAmount,
    type: args.type ?? RentalItemType.gear,
  });
};
