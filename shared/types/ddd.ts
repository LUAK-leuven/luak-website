import * as z from 'zod';

// eslint-disable-next-line @typescript-eslint/no-unnecessary-type-parameters
export const entityIdSchema = <Entity extends PropertyKey>() =>
  // eslint-disable-next-line zod/no-function-scoped-schema
  z.uuid().brand<Entity>();

export type EntityId<Entity extends PropertyKey = PropertyKey> = z.infer<
  ReturnType<typeof entityIdSchema<Entity>>
>;
