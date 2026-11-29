import type { Page } from '@playwright/test';
import { test as base } from '@playwright/test';
import dayjs from 'dayjs';

import { randomOf } from '#shared/utils/utils';
import { aRandomTestUser } from '#test/builders/user';
import { AppPage } from '#test/e2e/pages/app.page';
import { testServiceBuilder } from '#test/testServices';
import { type TestUser, type TestUserKey, testUserKeys } from '#test/TestUser';

export const test = base.extend<{
  luakPage: AppPage;
  services: ReturnType<typeof testServiceBuilder>;
}>({
  page: async ({ page }, use) => {
    // Block external requests to Google Calendar and Google Fonts because they are not needed for the tests and can cause flakiness.
    await page.route('**://calendar.google.com/**', (route) => route.abort());
    await page.route('**://fonts.googleapis.com/css**', (route) =>
      route.abort(),
    );

    await use(page);
  },
  luakPage: async ({ page }, use) => {
    await use(new AppPage(page));
  },
  services: [
    // eslint-disable-next-line no-empty-pattern
    async ({}, use) => {
      const start = dayjs();
      const services = testServiceBuilder();

      try {
        await use(services);
      } finally {
        await services.testDao().cleanupGeneratedData(start);
      }
    },
    { auto: true },
  ],
});

export const randomUserTest = test.extend<{
  user: TestUserKey;
}>({
  // eslint-disable-next-line no-empty-pattern
  user: async ({}, use) => {
    const user = randomOf(testUserKeys);
    await use(user);
  },
  storageState: async ({ user }, use) => {
    await use(authStateFile(user));
  },
});

export const generatedUserTest = test.extend<{
  user: TestUser;
}>({
  user: async ({ services: { userTestService } }, use) => {
    const user = aRandomTestUser();

    await userTestService().createUser(user);
    try {
      await use(user);
    } finally {
      await userTestService()
        .deleteUser(user)
        .catch((error: unknown) => {
          console.warn(`Could not delete generated user ${user.email}:`, error);
        });
    }
  },
});

export function authStateFile(user: TestUserKey) {
  return `./test/e2e/.auth/${user}.json`;
}

export async function navigateTo(page: Page, url: string) {
  await page.goto(url);
}
