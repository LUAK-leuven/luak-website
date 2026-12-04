import type { NewTopoForExistingRentalItem } from '#shared/api/rest/topo';
import { serviceBuilder } from '#shared/serviceBuilder';

export const useTopoService = () => {
  const supabase = useSupabaseClient();
  const { topoRepo: topoRepository } = serviceBuilder(supabase);

  const getDistinctTopoLibraryValues = async () =>
    await useRequiredAsyncData('distinctTopoLibraryValues', async () => {
      return await topoRepository().getDistinctTopoLibraryValues();
    });

  const saveNewTopo = async (
    topo: Omit<NewTopoForExistingRentalItem, 'rentalItemId'>,
  ) => {
    console.log('Saving new topo:', topo);

    await topoRepository().createWithNewRentalItem({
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
