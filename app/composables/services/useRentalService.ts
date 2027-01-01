import type {
  RentalId,
  RentalSummary,
  UnsavedRental,
} from '#shared/api/rest/rental/rental';
import type { UserId } from '#shared/api/rest/user';
import {
  publicRentalDetailsFromDb,
  rentalDetailsFromDb,
  RentalService,
} from '~/services/rentalService';

const RENTAL = 'rental';

export const useRentalService = () => {
  const rentalService = new RentalService(useSupabaseClient());

  const getAllRentals = async () => {
    const {
      data: rentals,
      status,
      error,
    } = await useLazyFetch<RentalSummary[]>('/api/rentals');
    watch(error, (value) => {
      console.error('getAllRentals', value);
    });
    return {
      rentals,
      status,
      error,
    };
  };

  const getRental = async (rentalId: RentalId) => {
    const { data, status, error } = await useLazyAsyncData(
      `${RENTAL}-getRental-${rentalId}`,
      async () => await rentalService.getRental(rentalId),
    );
    if (error.value) console.error(`getRental-${rentalId}`, error.value);
    const rental = computed(() => {
      if (!data.value) return undefined;
      return rentalDetailsFromDb(data.value);
    });
    return {
      rental,
      status,
      error,
    };
  };

  const save = async (rental: UnsavedRental) => {
    const { id, error } = await rentalService.saveRental(rental);
    invalidateCaches();
    return { id, error };
  };

  const edit = async (
    id: RentalId,
    rental: Omit<Omit<UnsavedRental_Deprecated, 'memberId'>, 'boardMemberId'>,
  ) => {
    const { error } = await rentalService.editRental(id, rental);
    invalidateCaches();
    return { error };
  };

  const update = async (id: RentalId, rental: Omit<RentalUpdate, 'id'>) => {
    const { error } = await rentalService.updateRental(id, rental);
    invalidateCaches();
    return { error };
  };

  const getRentalsForUser = async (userId: UserId) => {
    const { data, status, error } = await useLazyAsyncData(
      `${RENTAL}-getAllRentalsForUser-${userId}`,
      async () => await rentalService.getRentalsForUser(userId),
    );
    if (error.value) console.error('getAllRentals', error.value);
    const rentals = computed(() => {
      if (!data.value) return undefined;
      return data.value.map((rental) => publicRentalDetailsFromDb(rental));
    });
    return {
      rentals,
      status,
      error,
    };
  };

  return {
    save,
    edit,
    update,
    get: getRental,
    getAllRentals,
    getRentalsForUser,
  };
};

const invalidateCaches = () => {
  clearNuxtData((key) => key.startsWith(RENTAL));
};
