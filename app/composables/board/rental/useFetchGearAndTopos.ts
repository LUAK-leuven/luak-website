export const useFetchGearAndTopos = () => {
  const { data: allGear, pending: gearPending } = useLazyFetch(
    '/api/inventory',
    { method: 'get', query: { itemType: 'gear' } },
  );
  const { data: allTopos, pending: toposPending } = useLazyFetch(
    '/api/inventory',
    { method: 'get', query: { itemType: 'topo' } },
  );

  return {
    allGear,
    allTopos,
    pending: computed(() => gearPending.value || toposPending.value),
  };
};
