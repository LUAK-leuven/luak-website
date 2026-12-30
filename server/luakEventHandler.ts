import type { H3Event } from 'h3';
import type * as z from 'zod';

import { createUserId, type UserId } from '#shared/api/rest/user';
import { serviceBuilder } from '#shared/serviceBuilder';
import type { Database } from '#shared/types/database.types';
import { serverSupabaseClient, serverSupabaseUser } from '#supabase/server';

export default <T>(
  block: (args: {
    services: Awaited<ReturnType<typeof serviceBuilder>>;
    userId: UserId | undefined;
    getRouterParams: <T extends z.ZodType>(zodSchema: T) => Promise<z.infer<T>>;
    getQueryParams: <T extends z.ZodType>(zodSchema: T) => Promise<z.infer<T>>;
    event: H3Event;
  }) => Promise<T>,
) =>
  defineEventHandler(async (event) => {
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-arguments
    const supabase = await serverSupabaseClient<Database>(event);
    const user = await serverSupabaseUser(event);
    const userId = user === null ? undefined : createUserId(user.sub);

    return await block({
      services: serviceBuilder(supabase),
      userId,
      getRouterParams: <T extends z.ZodType>(zodSchema: T) =>
        getRouterParams(event, zodSchema),
      getQueryParams: <T extends z.ZodType>(zodSchema: T) =>
        getQueryParams(event, zodSchema),
      event,
    });
  });

const getRouterParams = async <T extends z.ZodType>(
  event: H3Event,
  zodSchema: T,
): Promise<z.infer<T>> => {
  const result = await getValidatedRouterParams(event, (data) =>
    zodSchema.safeParse(data),
  );

  if (!result.success)
    throw createError({
      status: 404,
      message: result.error.message,
      cause: result.error,
    });

  return result.data;
};

const getQueryParams = async <T extends z.ZodType>(
  event: H3Event,
  zodSchema: T,
): Promise<z.infer<T>> => {
  const result = await getValidatedQuery(event, (data) =>
    zodSchema.safeParse(data),
  );

  if (!result.success) {
    console.error(result.error);
    throw createError({
      status: 400,
      message: 'Invalid query parameters',
      cause: result.error,
    });
  }

  return result.data;
};
