import dayjs from 'dayjs';
import { test as baseTest } from 'vitest';

import { aRandomTestUser } from '#test/builders/user';
import { testServiceBuilder } from '#test/testServices';

export const integrationTest = baseTest
  .extend(
    'services',
    // eslint-disable-next-line no-empty-pattern
    ({}, { onCleanup }) => {
      const start = dayjs();

      const services = testServiceBuilder();

      onCleanup(async () => {
        await services.testDao().cleanupGeneratedData(start);
      });

      return services;
    },
  )
  .extend('$fetch', ({ services: { serverTestService } }) => {
    return serverTestService().fetch;
  })
  .extend('user', async ({ services: { userTestService } }, { onCleanup }) => {
    const user = aRandomTestUser();
    await userTestService().createUser(user);

    onCleanup(async () => {
      await userTestService()
        .deleteUser(user)
        .catch((error: unknown) => {
          console.warn(`Could not delete generated user ${user.email}:`, error);
        });
    });

    return user;
  });
