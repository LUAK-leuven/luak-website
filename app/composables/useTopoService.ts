import { createDepositFee } from '#shared/api/rest/rental';
import {
  createRentalItemName,
  RentalItemType,
} from '#shared/api/rest/rental/rentalItem';
import type { UnsavedTopo } from '#shared/api/rest/topo';
import { serviceBuilder } from '#shared/serviceBuilder';

export const useTopoService = () => {
  const supabase = useSupabaseClient();
  const { topoRepo: topoRepository, rentalItemRepo: rentalItemRepository } =
    serviceBuilder(supabase);

  const getDistinctTopoLibraryValues = async () =>
    await useRequiredAsyncData('distinctTopoLibraryValues', async () => {
      return await topoRepository().getDistinctTopoLibraryValues();
    });

  const saveNewTopo = async (topo: Omit<UnsavedTopo, 'rentalItemId'>) => {
    console.log('Saving new topo:', topo);

    const rentalItemId = await rentalItemRepository().create({
      name: createRentalItemName(
        `${topo.title} (${topo.yearPublished.toFixed()})`,
      ),
      depositFee: createDepositFee(500),
      type: RentalItemType.topo,
    });

    await topoRepository().create({
      rentalItemId,
      title: topo.title,
      authors: topo.authors,
      countries: topo.countries,
      yearPublished: topo.yearPublished,
      condition: topo.condition,
      typesOfClimbing: topo.typesOfClimbing,
      tags: topo.tags,
      placeInLibrary: topo.placeInLibrary,
      details: topo.details,
      languages: topo.languages,
    });
  };

  return {
    getDistinctTopoLibraryValues,
    saveNewTopo,
  };
};
