import { authStateFile, test } from '#test/e2e/fixtures';
import { testUserKeys, testUsers } from '#test/TestUser';

test('clean db', async ({ services: { userTestService } }) => {
  try {
    await userTestService().resetTestUsers();
  } catch (e) {
    console.warn('Failed to reset test users', e);
  }
});

if (process.env.SKIP_LOGIN_SETUP !== 'true') {
  testUserKeys.forEach((userKey) => {
    test(`login test users - ${userKey}`, async ({ context, luakPage }) => {
      await luakPage.login(testUsers[userKey]);

      await context.storageState({
        path: authStateFile(userKey),
      });
    });
  });
}
