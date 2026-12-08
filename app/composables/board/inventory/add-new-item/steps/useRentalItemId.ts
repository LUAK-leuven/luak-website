import {
  type RentalItemId,
  rentalItemIdSchema,
} from '#shared/api/rest/rental/rentalItem';

export const useRentalItemId = () => {
  const rentalItemId = useUrlState<RentalItemId | undefined>(
    'rentalItemId',
    (value) => {
      const result = rentalItemIdSchema.safeParse(value);
      if (result.success) return result.data;
      console.warn('Invalid rental item ID:', value);
      return undefined;
    },
  );

  return { rentalItemId };
};
