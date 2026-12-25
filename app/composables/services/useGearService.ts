import type { UnsavedGearItem } from '#shared/api/rest/gear';
import type { DepositFee } from '#shared/api/rest/rental/DepositFee';
import type { RentalId } from '#shared/api/rest/rental/rental';
import {
  type RentalItemId,
  type RentalItemName,
  RentalItemType,
} from '#shared/api/rest/rentalItem';
import type { InventoryItemId } from '#shared/domain/inventory/InventoryItem';
import { DuplicateRentalItemNameException } from '#shared/domain/topo/repository';
import { serviceBuilder } from '#shared/serviceBuilder';
import { GearService } from '~/services/gearService';

const GEAR = 'gear';

export function useGearService() {
  const supabase = useSupabaseClient();
  const gearService = new GearService(supabase);
  const { inventoryRepo, rentalItemRepo } = serviceBuilder(supabase);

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
    const inventoryId = await inventoryRepo().create(args);
    return {
      inventoryId,
    };
  };

  const saveRentalItem = async (args: {
    itemName: RentalItemName;
    depositFee: DepositFee;
  }) => {
    const { data: existingData } = await supabase
      .from('RentalItems')
      .select('id')
      .eq('name', args.itemName)
      .maybeSingle()
      .throwOnError();
    if (existingData !== null) {
      throw new DuplicateRentalItemNameException(args.itemName);
    }

    return await rentalItemRepo().create({
      name: args.itemName,
      depositFee: args.depositFee,
      type: RentalItemType.gear,
    });
  };

  return {
    getCompositeGearItems,
    markAsLost,
    saveGearItem,
    saveRentalItem,
  };
}
