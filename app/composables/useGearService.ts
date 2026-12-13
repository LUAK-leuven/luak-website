import type { UnsavedGearItem } from '#shared/api/rest/gear';
import type { RentalId } from '#shared/api/rest/rental';
import type { RentalItemId } from '#shared/api/rest/rental/rentalItem';
import type { InventoryItemId } from '#shared/domain/inventory/InventoryItem';
import { serviceBuilder } from '#shared/serviceBuilder';
import { GearService } from '~/services/gearService';

const GEAR = 'gear';

export function useGearService() {
  const supabase = useSupabaseClient();
  const gearService = new GearService(supabase);
  const gearRepository = serviceBuilder(supabase).inventoryRepo();

  const getCompositeGearItems = async () => {
    const { data, error, status } = await useLazyAsyncData(
      `${GEAR}-getCompositeGearItems`,
      async () => await gearService.getCompositeGearItems(),
    );
    if (error.value) console.error('getCompositeGearItems', error.value);
    return {
      data,
      status,
      error,
    };
  };

  const markAsLost = async (args: {
    rentalItemId: RentalItemId;
    rentalId: RentalId;
    inventoryItemId: InventoryItemId;
    lostAmount: number;
  }) => {
    const { error } = await gearService.markAsLost(args);
    if (error) console.error('markAsLost', error);
    return {
      error,
    };
  };

  const saveGearItem = async (args: UnsavedGearItem) => {
    const inventoryId = await gearRepository.create(args);
    return {
      inventoryId,
    };
  };

  return {
    getCompositeGearItems,
    markAsLost,
    saveGearItem,
  };
}
