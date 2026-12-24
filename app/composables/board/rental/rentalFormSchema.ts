import { object as yupObject, string as yupString } from 'yup';

import type { RentalItemWithAvailability } from '#shared/api/rest/availability';
import type { UserId } from '#shared/api/rest/user';
import { depositFeeSchema } from '~/composables/board/rental/depositFeeSchema';
import { createRentalSelectionSchema } from '~/composables/board/rental/selectionSchema';
import { yup_phone } from '~/utils/yup';

export const createRentalFormSchema = (args: {
  allGear: RentalItemWithAvailability[];
  allTopos: RentalItemWithAvailability[];
}) =>
  yupObject({
    memberId: yupString<UserId | 'non-user'>().required(
      'You must select a member.',
    ),
    dateBorrow: yupString().required().label('date borrow'),
    dateReturn: yupString()
      .required()
      .test(
        'isAfter',
        'Return date must be after borrow date',
        (date, context) => {
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          return context.parent.dateBorrow < date;
        },
      )
      .label('return date'),
    gear: createRentalSelectionSchema(args.allGear),
    topos: createRentalSelectionSchema(args.allTopos),
    depositFee: depositFeeSchema,
    paymentMethod: yupString<'transfer' | 'cash'>().when('depositFee', {
      is: (depositFee: number) => depositFee > 0,
      then: (schema) => schema.required('You must select a payment method.'),
      otherwise: (schema) => schema.notRequired().default('cash'),
    }),
    contactInfo: yupObject({
      fullName: yupString().required().label('full name'),
      email: yupString().email().label('email'),
      phone: yup_phone.label('phone number'),
    })
      .optional()
      .default(undefined)
      .test('email and phone', function (contact) {
        if (contact && !contact.email && !contact.phone) {
          return this.createError({
            path: this.path,
            message: `One of email or phone number is required`,
          });
        }
        return true;
      })
      .when('memberId', {
        is: (memberId: string) => memberId === 'non-user',
        then: (schema) => schema.required(),
        otherwise: () => yupObject().optional().default(undefined),
      }),
    comments: yupString(),
  });
