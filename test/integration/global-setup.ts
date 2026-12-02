import { configDotenv } from 'dotenv';

import { testServiceBuilder } from '#test/testServices';

configDotenv({ path: '.env.local', quiet: true });

export default async function globalSetup() {
  try {
    await testServiceBuilder().userTestService().resetTestUsers();
  } catch (e) {
    console.warn('Failed to reset test users', e);
  }
}
