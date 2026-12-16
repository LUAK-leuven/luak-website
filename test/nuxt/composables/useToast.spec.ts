import { afterEach, beforeEach, expect, test, vi } from 'vitest';

const toastTimeout = 5000;
const toastProgress = (timeMs: number) => 1 - timeMs / toastTimeout;

beforeEach(() => {
  vi.useFakeTimers();
  clearNuxtState('luak.toast', { reset: true });
});

afterEach(() => {
  vi.useRealTimers();
});

test('useToast queues multiple toasts', () => {
  const { show, toasts } = useToast();

  show('success', 'same message');
  show('success', 'same message');

  expect(toasts.value).toHaveLength(2);
});

test('useToast closes the toast with the matching id', () => {
  const { show, toasts } = useToast();

  const toast1 = show('error', 'toast 1');
  const toast2 = show('warning', 'toast 2');
  const toast3 = show('info', 'hey');
  expect(toasts.value).toHaveLength(3);

  toast2.value!.close();

  expect(toasts.value).toHaveLength(2);
  expect(toasts.value).toContain(toast1.value);
  expect(toasts.value).toContain(toast3.value);
  expect(toasts.value).not.toContain(toast2.value);
});

test(`useToast automatically closes a toast after ${toastTimeout.toFixed()}ms`, async () => {
  const { show, toasts } = useToast();

  show('info', 'tttttoaaaaast 🫨');

  await vi.advanceTimersByTimeAsync(toastTimeout);

  expect(toasts.value).toHaveLength(0);
});

test('useToast exposes timed progress', async () => {
  const { show, toasts } = useToast();

  show('success', 'abc');

  expect(toasts.value[0]?.progress).toBe(1);

  await vi.advanceTimersByTimeAsync(toastTimeout / 2);
  expect(toasts.value[0]?.progress).toBe(0.5);
});

test('useToast clears the timer when a toast is closed manually', async () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  const { show, toasts } = useToast();

  const toast = show('info', 'another toast');
  await vi.advanceTimersByTimeAsync(toastTimeout / 3);
  toast.value!.close();

  expect(toasts.value).toHaveLength(0);

  await vi.advanceTimersByTimeAsync(toastTimeout);

  expect(warn).not.toHaveBeenCalled();

  warn.mockRestore();
});

test('useToast runs independent timers for each toast', async () => {
  const { show, toasts } = useToast();

  const toast1 = show('error', 'toast 1');
  await vi.advanceTimersByTimeAsync(1000);
  const toast2 = show('info', 'toast 2');

  await vi.advanceTimersByTimeAsync(1000);
  expect(toast1.value?.progress).toBe(toastProgress(2000));
  expect(toast2.value?.progress).toBe(toastProgress(1000));

  await vi.advanceTimersByTimeAsync(toastTimeout - 2000);
  expect(toasts.value).toHaveLength(1);

  await vi.advanceTimersByTimeAsync(3000);
  expect(toasts.value).toHaveLength(0);
});

test('useToast pauses a toast without changing its progress, and resumes', async () => {
  const { show } = useToast();

  const toast1 = show('warning', 'toast 1');
  const toast2 = show('error', 'toast 2');

  toast1.value!.pause();
  await vi.advanceTimersByTimeAsync(1000);

  expect(toast1.value?.progress).toBe(toastProgress(0));
  expect(toast2.value?.progress).toBe(toastProgress(1000));

  toast1.value!.resume();
  await vi.advanceTimersByTimeAsync(2000);

  expect(toast1.value?.progress).toBe(toastProgress(2000));
});

test('useToast clears paused toast bookkeeping when dismissed', async () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  const { show, toasts } = useToast();
  const toast = show('warning', 'hellooooo');

  toast.value!.pause();
  toast.value!.close();

  expect(toasts.value).toHaveLength(0);

  await vi.advanceTimersByTimeAsync(toastTimeout);
  expect(warn).not.toHaveBeenCalled();

  warn.mockRestore();
});
