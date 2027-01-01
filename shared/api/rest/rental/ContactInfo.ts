import * as z from 'zod';

import { rentalMemberNameSchema } from '#shared/api/rest/rental/RentalMemberName';

declare const _contactInfoBrand: unique symbol;
export const contactInfoSchema = z
  .object({
    fullName: rentalMemberNameSchema,
    email: z.email().or(z.undefined()),
    phoneNumber: z.string().or(z.undefined()),
  })
  .refine((data) => data.email || data.phoneNumber, {
    error: 'An email or phone number is required',
  })
  .brand<typeof _contactInfoBrand>();

export type ContactInfo = z.infer<typeof contactInfoSchema>;

export const createContactInfo = (args: {
  fullName: string;
  email: string | undefined;
  phoneNumber: string | undefined;
}): ContactInfo => contactInfoSchema.parse(args);
