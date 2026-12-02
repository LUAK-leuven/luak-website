import { serviceBuilder } from '#shared/serviceBuilder';

export const useTopoService = () => {
  const supabase = useSupabaseClient();
  const topoRepository = serviceBuilder(supabase).topoRepo();

  const getDistinctTopoLibraryValues = async () =>
    await useRequiredAsyncData('distinctTopoLibraryValues', async () => {
      return await topoRepository.getDistinctTopoLibraryValues();
    });

  return {
    getDistinctTopoLibraryValues,
  };
};
