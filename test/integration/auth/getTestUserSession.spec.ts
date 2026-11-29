import { expect } from 'vitest';

import { testUsers } from '#test/TestUser';
import { integrationTest } from '#test/vitest/fixtures';

integrationTest(
  'getTestUserSession keeps another session of the same user valid',
  async ({ services: { supabase, userTestService } }) => {
    const { email, password } = testUsers.paidMembership;
    const { data, error } = await supabase().auth.signInWithPassword({
      email,
      password,
    });
    expect(error).toBeNull();
    const accessToken = data.session?.access_token;
    if (!accessToken) throw new Error(`No session returned for ${email}`);

    await userTestService().getTestUserSession('paidMembership');

    const { error: userError } = await supabase().auth.getUser(accessToken);
    expect(userError).toBeNull();
  },
);
