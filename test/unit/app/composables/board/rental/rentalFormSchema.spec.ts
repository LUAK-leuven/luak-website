import { expect, test } from 'vitest';
import type { InferType as YupInfer } from 'yup';

import { type DeepPartial, randomOf } from '#shared/utils/utils';
import { aRandomUserId } from '#test/builders/ids';
import { createRentalFormSchema } from '~/composables/board/rental/rentalFormSchema';

const rentalFormSchema = createRentalFormSchema({ allGear: [], allTopos: [] });

test('aDefaultRental is valid', () => {
  const rental = aDefaultRental();

  expect(() => rentalFormSchema.validateSync(rental)).not.toThrow();
});

test('When depositFee is 0, payment method is not required', () => {
  const rental = aDefaultRental({
    depositFee: 0,
    paymentMethod: undefined,
  });

  expect(() => rentalFormSchema.validateSync(rental)).not.toThrow();
});

test('Payment method is required', () => {
  const rental = aDefaultRental({
    depositFee: 10,
    paymentMethod: undefined,
  });

  expect(() => rentalFormSchema.validateSync(rental)).toThrow(
    'You must select a payment method.',
  );
});

test.for([{}, { fullName: 'someone' }, undefined])(
  'Given a valid userId, contactInfo is ignored',
  (contactInfo) => {
    const rental = aDefaultRental({
      memberId: aRandomUserId(),
      contactInfo,
    });

    expect(() => rentalFormSchema.validateSync(rental)).not.toThrow();
  },
);

test('Given a non-member, contactInfo is required', () => {
  const rental = aDefaultRental({
    memberId: 'non-user',
    contactInfo: undefined,
  });

  expect(() => rentalFormSchema.validateSync(rental)).toThrow(
    'contactInfo is a required field',
  );
});

test('contactInfo - email or phone is required', () => {
  const rental = aDefaultRental({
    memberId: 'non-user',
    contactInfo: {
      fullName: 'Me',
    },
  });

  expect(() => rentalFormSchema.validateSync(rental)).toThrow(
    'One of email or phone number is required',
  );
});

test('contactInfo - name is required', () => {
  const rental = aDefaultRental({
    memberId: 'non-user',
    contactInfo: {
      email: 'test@mail.com',
    },
  });

  expect(() => rentalFormSchema.validateSync(rental)).toThrow(
    'full name is a required field',
  );
});

const aDefaultRental = (args: DeepPartial<RentalFormState> = {}) => {
  const defaultArgs: RentalFormState = {
    depositFee: randomOf([0, 10]),
    memberId: aRandomUserId(),
    dateBorrow: '2024-01-02',
    dateReturn: '2024-02-02',
    gear: {},
    topos: {},
    paymentMethod: randomOf(['cash', 'cash']),
  };
  return { ...defaultArgs, ...args };
};

type RentalFormState = YupInfer<ReturnType<typeof createRentalFormSchema>>;
