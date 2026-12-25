import * as z from 'zod';

const rentalStatusValues = [
  'reserved',
  'notReturned',
  'partiallyReturned',
  'returned',
] as const;

declare const _rentalStatusBrand: unique symbol;

const rentalStatusSchema = z
  .literal(rentalStatusValues)
  .brand<typeof _rentalStatusBrand>();

export type RentalStatus = z.infer<typeof rentalStatusSchema>;

const asRentalStatus = <T extends (typeof rentalStatusValues)[number]>(
  value: T,
): T & z.$brand<typeof _rentalStatusBrand> =>
  // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
  rentalStatusSchema.parse(value) as T & z.$brand<typeof _rentalStatusBrand>;

export const RentalStatus = {
  reserved: asRentalStatus('reserved'),
  notReturned: asRentalStatus('notReturned'),
  partiallyReturned: asRentalStatus('partiallyReturned'),
  returned: asRentalStatus('returned'),
} as const;
