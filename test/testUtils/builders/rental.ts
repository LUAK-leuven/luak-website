import dayjs from 'dayjs';

import { createBorrowDate } from '#shared/api/rest/rental/BorrowDate';
import { createContactInfo } from '#shared/api/rest/rental/ContactInfo';
import { createDepositFee } from '#shared/api/rest/rental/DepositFee';
import { MemberId } from '#shared/api/rest/rental/MemberId';
import {
  createRentalId,
  type UnsavedRental,
} from '#shared/api/rest/rental/rental';
import { createRentedAmount } from '#shared/api/rest/rental/rentedItem/RentedAmount';
import { createReturnDate } from '#shared/api/rest/rental/ReturnDate';
import {
  createRentalItemId,
  createRentalItemName,
  type RentalItemId,
  RentalItemType,
} from '#shared/api/rest/rentalItem';
import { ActiveRental } from '#shared/domain/rental/Rental';
import { RentedItem as RentedItemDomain } from '#shared/domain/rental/RentedItem';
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

export const anUnsavedRental = (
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

type ActiveRentalArgs = ConstructorParameters<typeof ActiveRental>[0];

export const anActiveRental = (
  args: Partial<ActiveRentalArgs> = {},
): ActiveRental => {
  const defaultArgs: ActiveRentalArgs = {
    id: aRandomRentalId(),
    memberId: MemberId.nonMember,
    contactInfo: undefined,
    boardMemberId: aRandomUserId(),
    rentedItems: [],
    borrowDate: createBorrowDate(dayjs()),
    returnDate: createReturnDate(dayjs().add(1, 'week')),
    comments: '',
    depositFee: aRandomDepositFee(),
    paymentMethod: randomOf<PaymentMethod>(['cash', 'transfer']),
    depositReturned: randomBool(),
  };

  return new ActiveRental({
    ...defaultArgs,
    ...args,
  });
};

type RentedItemArgs = {
  id: RentalItemId;
  name: string;
  rentedAmount: number;
  returnedAmount: number;
  lostAmount: number;
  type: RentalItemType;
};

export const aRentedItem = (
  args: Partial<RentedItemArgs> = {},
): RentedItemDomain => {
  const defaultArgs: RentedItemArgs = {
    id: aRandomRentalItemId(),
    name: 'An arbitrary item',
    rentedAmount: 1,
    returnedAmount: 0,
    lostAmount: 0,
    type: randomOf([RentalItemType.gear, RentalItemType.topo]),
  };
  const argsss = { ...defaultArgs, ...args };

  return new RentedItemDomain({
    id: argsss.id,
    name: createRentalItemName(argsss.name),
    rentedAmount: createRentedAmount(argsss.rentedAmount),
    returnedAmount: argsss.returnedAmount,
    lostAmount: argsss.lostAmount,
    type: argsss.type,
  });
};
