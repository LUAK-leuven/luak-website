import dayjs from 'dayjs';
import { test as baseTest } from 'vitest';

import { aRandomTestUser } from '#test/builders/user';
import { testServiceBuilder } from '#test/testServices';

const userService = testServiceBuilder().userTestService();

export const generatedUserTest = baseTest.extend(
  'user',
  // eslint-disable-next-line no-empty-pattern
  async ({}, { onCleanup }) => {
    const user = aRandomTestUser();
    await userService.createUser(user);

    onCleanup(async () => {
      await userService.deleteUser(user).catch((error: unknown) => {
        console.warn(`Could not delete generated user ${user.email}:`, error);
      });
    });

    return user;
  },
);

export const integrationTest = generatedUserTest
  .extend(
    'services',
    // eslint-disable-next-line no-empty-pattern
    ({}, { onCleanup }) => {
      const start = dayjs();

      const services = testServiceBuilder();

      onCleanup(async () => {
        await services.testDao().cleanInventoryEvents();
        await services.testDao().clearRentals();
      });

      return services;
    },
  )
  .extend('$fetch', ({ services: { serverTestService } }) => {
    return serverTestService().fetch;
  });
