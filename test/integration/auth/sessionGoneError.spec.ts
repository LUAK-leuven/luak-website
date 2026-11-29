import type { AuthError, Session, SupabaseClient } from '@supabase/supabase-js';
import { expect } from 'vitest';

import type { Database } from '#shared/types/database.types';
import { createSupabaseClientForTests } from '#test/testServices';
import type { TestUser } from '#test/TestUser';
import { integrationTest } from '#test/vitest/fixtures';
import { isSessionGoneError } from '~/utils/isSessionGoneError';

integrationTest(
  'isSessionGoneError classifies the error of a session revoked by a global sign-out',
  async ({ user }) => {
    const revokingClient = createSupabaseClientForTests();
    const revokedClient = createSupabaseClientForTests();
    await signIn(revokingClient, user);
    await signIn(revokedClient, user);

    const { error: signOutError } = await revokingClient.auth.signOut({
      scope: 'global',
    });
    expect(signOutError).toBeNull();

    const { error } = await revokedClient.auth.updateUser({
      password: 'NewPassword123!',
    });

    expectSessionGone(error);
  },
);

integrationTest(
  'isSessionGoneError classifies the error of a refresh token revoked by a global sign-out',
  async ({ user }) => {
    const client = createSupabaseClientForTests();
    const { refresh_token: revokedRefreshToken } = await signIn(client, user);

    const revokingClient = createSupabaseClientForTests();
    await signIn(revokingClient, user);
    const { error: signOutError } = await revokingClient.auth.signOut({
      scope: 'global',
    });
    expect(signOutError).toBeNull();

    const refreshingClient = createSupabaseClientForTests();
    const { error } = await refreshingClient.auth.refreshSession({
      refresh_token: revokedRefreshToken,
    });

    expectSessionGone(error);
  },
);

integrationTest(
  'isSessionGoneError does not classify a weak password error as session gone',
  async ({ user }) => {
    const client = createSupabaseClientForTests();
    await signIn(client, user);

    const WEAK_PASSWORD = '123';
    const { error } = await client.auth.updateUser({ password: WEAK_PASSWORD });

    expectNotSessionGone(error);
  },
);

integrationTest(
  'isSessionGoneError classifies the error of an authenticated request without a session',
  async () => {
    const clientWithoutSession = createSupabaseClientForTests();

    const { error } = await clientWithoutSession.auth.updateUser({
      password: 'NewPassword123!',
    });

    expectSessionGone(error);
  },
);

const signIn = async (
  client: SupabaseClient<Database>,
  user: TestUser,
): Promise<Session> => {
  const { data, error } = await client.auth.signInWithPassword({
    email: user.email,
    password: user.password,
  });
  expect(error).toBeNull();
  if (data.session === null) throw new Error(`No session for ${user.email}`);
  return data.session;
};

const expectSessionGone = (error: AuthError | null) => {
  if (error === null) throw new Error('Expected an error, got success');
  expect(isSessionGoneError(error)).toBe(true);
};

const expectNotSessionGone = (error: AuthError | null) => {
  if (error === null) throw new Error('Expected an error, got success');
  expect(isSessionGoneError(error)).toBe(false);
};
