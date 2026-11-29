export default defineNuxtRouteMiddleware(async (to) => {
  if (to.path.startsWith('/board')) {
    const supabase = useSupabaseClient();
    const user = useSupabaseUser();

    if (user.value === null) {
      return navigateTo({
        name: 'login',
        query: {
          redirect: to.fullPath,
        },
      });
    }

    const { data } = await supabase
      .from('BoardMembers')
      .select('user_id')
      .eq('user_id', user.value.sub)
      .maybeSingle();

    if (data === null) {
      return abortNavigation(
        createError({
          status: 403,
          statusText: 'Unauthorized',
          message: 'The board section is restricted to board members only',
        }),
      );
    }
  }
});
