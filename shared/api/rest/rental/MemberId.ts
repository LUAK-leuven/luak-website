import * as z from 'zod';

import { userIdSchema } from '#shared/api/rest/user';

const nonMember = 'non-member';

declare const _memberIdBrand: unique symbol;
export const memberIdSchema = z
  .union([userIdSchema, z.literal(nonMember)])
  .brand<typeof _memberIdBrand>();

export type MemberId = z.infer<typeof memberIdSchema>;
export const createMemberId = (value: string) => memberIdSchema.parse(value);

export const MemberId = {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
  nonMember: nonMember as typeof nonMember & z.$brand<typeof _memberIdBrand>,
} satisfies Record<string, MemberId>;
