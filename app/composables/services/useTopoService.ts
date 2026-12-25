import { createRentalItemName } from '#shared/api/rest/rentalItem';
import type { NewTopoWithNewRentalItem } from '#shared/api/rest/topo';
import { serviceBuilder } from '#shared/serviceBuilder';
import { useRequiredAsyncData } from '~/composables/services/useRequiredAsyncData';

export const useTopoService = () => {
  const supabase = useSupabaseClient();
  const { topoRepo: topoRepository } = serviceBuilder(supabase);

  const getDistinctTopoLibraryValues = async () =>
    await useRequiredAsyncData('distinctTopoLibraryValues', async () => {
      return await topoRepository().getDistinctTopoLibraryValues();
    });

  const saveNewTopo = async (topo: NewTopoWithNewRentalItem) => {
    console.log('Saving new topo:', topo);

    const rentalItemId = await topoRepository().findExisting(topo);
    if (rentalItemId === undefined) {
      return await topoRepository().createWithNewRentalItem({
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
    } else {
      const topoId = await topoRepository().createForExistingRentalItem({
        rentalItemId,
        ...topo,
      });
      return { topoId };
    }
  };

  const getExistingTopos = async () =>
    await useRequiredAsyncData('existingTopos', async () => {
      const { data } = await supabase
        .from('RentalItems')
        .select('name')
        .eq('item_type', 'topo')
        .throwOnError();
      return data.map((it) => createRentalItemName(it.name));
    });

  return {
    getDistinctTopoLibraryValues,
    saveNewTopo,
    getExistingTopos,
  };
};
