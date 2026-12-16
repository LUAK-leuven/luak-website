import type { UnsavedGearItem } from '#shared/api/rest/gear';
import type { DepositFee, RentalId } from '#shared/api/rest/rental';
import {
  createRentalItemId,
  type RentalItemId,
  type RentalItemName,
} from '#shared/api/rest/rental/rentalItem';
import type { InventoryItemId } from '#shared/domain/inventory/InventoryItem';
import { DuplicateRentalItemNameException } from '#shared/domain/topo/repository';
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

    const { data } = await supabase
      .from('RentalItems')
      .insert({
        name: args.itemName,
        deposit_fee: args.depositFee,
        item_type: 'gear',
      })
      .select('id')
      .single()
      .throwOnError();
    return createRentalItemId(data.id);
  };

  return {
    getCompositeGearItems,
    markAsLost,
    saveGearItem,
    saveRentalItem,
  };
}
