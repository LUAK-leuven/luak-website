import { expect, type Page } from '@playwright/test';

import { generatedUserTest, randomUserTest, test } from '#test/e2e/fixtures';
import { LoginPage } from '#test/e2e/pages/login.page';
import { ProfileOverviewPage } from '#test/e2e/pages/profile/overview.page';
import { ProfileSettingsPage } from '#test/e2e/pages/profile/settings.page';
import type { TestUser } from '#test/TestUser';
import { testUsers } from '#test/TestUser';

generatedUserTest('Login & logout — happy path', async ({ page, user }) => {
  const loginPage = await LoginPage.navigate(page);
  const profilePage = await loginPage.loginAsserted(user.email, user.password);
  await Promise.all([
    expect(page).toHaveURL(ProfileOverviewPage.path),
    expect(page.getByTestId('nav.profile').first()).toBeVisible(),
  ]);

  await profilePage.logout();
  await expect(page.getByTestId('nav.login').first()).toBeVisible();
});

generatedUserTest(
  'Log out — keeps the session of the same user on another device',
  async ({ page, browser, user }) => {
    const otherDeviceContext = await browser.newContext();
    try {
      const otherDevicePage = await otherDeviceContext.newPage();
      await _login(page, user);
      await _login(otherDevicePage, user);

      const profilePage = new ProfileOverviewPage(page);
      await profilePage.logout();

      await otherDevicePage.goto(ProfileSettingsPage.path);
      await otherDevicePage.waitForLoadState('networkidle');
      await expect(otherDevicePage).toHaveURL(
        new RegExp(`${ProfileSettingsPage.path}$`),
      );

      // A reload only reads the locally stored session. Changing the password is validated by the auth server, so it fails if the session was revoked.
      const otherDeviceSettings = new ProfileSettingsPage(otherDevicePage);
      await otherDeviceSettings.newPasswordInput.fill('NewPassword123!');
      await otherDeviceSettings.confirmPasswordInput.fill('NewPassword123!');
      await otherDeviceSettings.changePasswordButton.click();
      await expect(otherDevicePage.getByTestId('toast').first()).toHaveText(
        /Password changed successfully\./,
      );
    } finally {
      await otherDeviceContext.close();
    }
  },
);

test('Login — wrong email shows "invalid login credentials" on password field', async ({
  luakPage,
}) => {
  const loginPage = await luakPage.toLogin();
  await loginPage.login('not_an_existing_account@test.com', 'some_password');

  await expect(loginPage.errorMessage).toHaveText('Invalid login credentials');
});

test('Login — wrong password shows "invalid login credentials" on password field', async ({
  luakPage,
}) => {
  const loginPage = await luakPage.toLogin();
  await loginPage.login(testUsers.paidLastYear.email, 'wrong_password');

  await expect(loginPage.errorMessage).toHaveText('Invalid login credentials');
});

randomUserTest(
  'Login — already logged in redirects to profile',
  async ({ luakPage, page }) => {
    await luakPage.toLogin();
    await expect(page).toHaveURL(ProfileOverviewPage.path);
  },
);

const _login = async (page: Page, user: TestUser) => {
  const loginPage = await LoginPage.navigate(page);
  const profilePage = await loginPage.loginAsserted(user.email, user.password);
  await expect(profilePage.hiUserName).toBeVisible();
  return profilePage;
};
