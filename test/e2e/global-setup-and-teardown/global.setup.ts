import { authStateFile, test } from '#test/e2e/fixtures';
import { testUserKeys, testUsers } from '#test/TestUser';

if (process.env.SKIP_LOGIN_SETUP !== 'true') {
  test('reset test users', async ({ services: { userTestService } }) => {
    try {
      await userTestService().resetTestUsers();
    } catch (e) {
      console.warn('Failed to reset test users', e);
    }
  });

  testUserKeys.forEach((userKey) => {
    test(`login test users - ${userKey}`, async ({ context, luakPage }) => {
      await luakPage.login(testUsers[userKey]);

      await context.storageState({
        path: authStateFile(userKey),
      });
    });
  });
}
