import { mountSuspended } from '@nuxt/test-utils/runtime';
import { expect, test, vi } from 'vitest';

import ToastNotification from '~/components/ToastNotification.vue';
import { createToastId, type ToastType } from '~/composables/useToast';

const pause = vi.fn();
const resume = vi.fn();
const close = vi.fn();

test('emits close when the close button is clicked', async () => {
  const wrapper = await mountToastNotification(aToast());

  await wrapper.get('[data-testId="toast-close-button"]').trigger('click');

  expect(close).toHaveBeenCalledTimes(1);
});

test('renders a full progress bar when progress is 1', async () => {
  const wrapper = await mountToastNotification(aToast({ progress: 1 }));

  const progressBar = wrapper.get('[data-testId="toast-progress"]');

  expect(progressBar.attributes('style')).toContain('width: 100%');
});

test('renders a half-width progress bar when progress is 0.5', async () => {
  const wrapper = await mountToastNotification(aToast({ progress: 0.5 }));

  expect(
    wrapper.get('[data-testId="toast-progress"]').attributes('style'),
  ).toContain('width: 50%');
});

test('emits pause and resume when the toast is hovered', async () => {
  const wrapper = await mountToastNotification(aToast());

  await wrapper.get('[data-testId="toast"]').trigger('mouseenter');
  await wrapper.get('[data-testId="toast"]').trigger('mouseleave');

  expect(pause).toHaveBeenCalledOnce();
  expect(resume).toHaveBeenCalledOnce();
});

const mountToastNotification = async (toast: Toast) =>
  await mountSuspended(ToastNotification, {
    props: { toast },
  });

const aToast = (
  args: Partial<{
    message: string;
    type: ToastType;
    progress: number;
  }> = {},
) => {
  const id = createToastId(crypto.randomUUID());
  const defaultArgs: Toast = {
    id,
    message: 'Test message',
    type: randomOf(['success', 'warning', 'error', 'info']),
    progress: Math.random(),
    pause: () => {
      pause(id);
    },
    resume: () => {
      resume(id);
    },
    close: () => {
      close(id);
    },
  };

  return { ...defaultArgs, ...args };
};
