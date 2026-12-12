import {
  createRentalItemName,
  type RentalItemId,
  rentalItemIdSchema,
} from '#shared/api/rest/rental/rentalItem';

export const useRentalItem = () => {
  const error = ref<Error | undefined>(undefined);

  const rentalItemId = useUrlState<RentalItemId | undefined>(
    'rentalItemId',
    (value) => {
      const result = rentalItemIdSchema.safeParse(value);
      if (result.success) {
        error.value = undefined;
        return result.data;
      } else {
        console.warn(result.error.issues);
        error.value = new Error(
          `Invalid rental item ID: ${result.error.issues[0]?.message ?? ''}`,
          {
            cause: result.error,
          },
        );
        return undefined;
      }
    },
  );

  const set = (id: RentalItemId) => {
    rentalItemId.value = id;
  };

  const get = async () => {
    const supabase = useSupabaseClient();

    const { data: itemName, error } = await useAsyncData(
      `rentalItemName`,
      async () => {
        if (!rentalItemId.value) {
          if (error.value) {
            throw error.value;
          }
          throw new Error('Rental item ID is required');
        }
        const { data } = await supabase
          .from('RentalItems')
          .select('name')
          .eq('id', rentalItemId.value)
          .single()
          .throwOnError();
        return createRentalItemName(data.name);
      },
      { watch: [rentalItemId] },
    );
    return { rentalItemId: readonly(rentalItemId), itemName, error };
  };

  return {
    set,
    get,
  };
};
