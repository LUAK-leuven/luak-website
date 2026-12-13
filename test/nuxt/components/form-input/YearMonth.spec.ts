import { type DOMWrapper, mount, type VueWrapper } from '@vue/test-utils';
import { describe, expect, test } from 'vitest';
import { nextTick } from 'vue';

import { createYearMonth } from '#shared/types/common';
import { withFakeTimers } from '#test/vitest/withFakeTimers';
import YearMonthInput from '~/components/form-input/YearMonthInput.vue';

// Frozen "now": 15 June 2026. Future months in 2026 are July to December.
const NOW = '2026-06-15T12:00:00';

type Props = Partial<InstanceType<typeof YearMonthInput>['$props']>;

type Wrapper = Pick<VueWrapper, 'emitted' | 'get' | 'setProps' | 'text'>;

type Control = Omit<DOMWrapper<HTMLSelectElement | HTMLInputElement>, 'exists'>;

const month = (wrapper: Wrapper) =>
  wrapper.get<HTMLSelectElement>('[data-testId="year-month.month"]');
const year = (wrapper: Wrapper) =>
  wrapper.get<HTMLInputElement>('[data-testId="year-month.year"]');
const isEmpty = (control: Control) => control.element.value === '';

const mountOn = async (now: string, props: Props = {}) => {
  let wrapper!: Wrapper;
  withFakeTimers(({ setTime }) => {
    setTime(now);
    wrapper = mount(YearMonthInput, { props });
  });
  // The number input is only enabled after mount, so wait for that re-render.
  await nextTick();
  return wrapper;
};

const lastEmittedModel = (wrapper: Wrapper) =>
  wrapper.emitted('update:modelValue')?.at(-1)?.[0];

// Values are passed as text, as they are typed or chosen in the DOM.
const choose = (control: Control, value: number) =>
  control.setValue(value.toString());

describe('emitting the value', () => {
  test('choosing a month and a year emits { year, month } as numbers', async () => {
    const wrapper = await mountOn(NOW);

    await choose(month(wrapper), 3);
    await choose(year(wrapper), 2025);

    expect(lastEmittedModel(wrapper)).toEqual({ year: 2025, month: 3 });
  });

  test('choosing only one part does not emit a value', async () => {
    const wrapper = await mountOn(NOW);

    await choose(month(wrapper), 3);

    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  test('clearing the month of a complete value emits undefined', async () => {
    const wrapper = await mountOn(NOW, {
      modelValue: createYearMonth(2025, 3),
    });

    await month(wrapper).setValue('');

    expect(lastEmittedModel(wrapper)).toBeUndefined();
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1);
  });

  test('clearing the year of a complete value emits undefined', async () => {
    const wrapper = await mountOn(NOW, {
      modelValue: createYearMonth(2025, 3),
    });

    await year(wrapper).setValue('');

    expect(lastEmittedModel(wrapper)).toBeUndefined();
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1);
  });
});

describe('showing the value', () => {
  test('a filled model value shows in the inputs', async () => {
    const wrapper = await mountOn(NOW, {
      modelValue: createYearMonth(2025, 3),
    });

    expect(month(wrapper).element.value).toBe('3');
    expect(year(wrapper).element.value).toBe('2025');
  });

  test('a model value set after mount shows in the inputs', async () => {
    const wrapper = await mountOn(NOW);

    await wrapper.setProps({ modelValue: createYearMonth(2024, 11) });

    expect(month(wrapper).element.value).toBe('11');
    expect(year(wrapper).element.value).toBe('2024');
  });
});

describe('parent clearing the model', () => {
  test('a parent setting the model to undefined keeps a filled value', async () => {
    const wrapper = await mountOn(NOW, {
      modelValue: createYearMonth(2025, 3),
    });

    await wrapper.setProps({ modelValue: undefined });

    expect(month(wrapper).element.value).toBe('3');
    expect(year(wrapper).element.value).toBe('2025');
  });

  test('a parent setting the model to undefined keeps a partial entry', async () => {
    const wrapper = await mountOn(NOW, {
      modelValue: createYearMonth(2025, 3),
    });
    await year(wrapper).setValue('');

    await wrapper.setProps({ modelValue: undefined });

    expect(month(wrapper).element.value).toBe('3');
    expect(isEmpty(year(wrapper))).toBe(true);
  });
});

describe('props passthrough', () => {
  test('label is rendered', async () => {
    const wrapper = await mountOn(NOW, { label: 'Purchase date' });

    expect(wrapper.text()).toContain('Purchase date');
  });

  test('error message is shown', async () => {
    const wrapper = await mountOn(NOW, { error: 'Required' });

    expect(wrapper.get('[data-testId="error-message"]').text()).toBe(
      'Required',
    );
  });
});

test('error marks both selects as errors', async () => {
  const wrapper = await mountOn(NOW, { error: 'Required' });

  expect(month(wrapper).classes()).toContain('select-error');
  expect(year(wrapper).classes()).toContain('input-error');
});

describe('YearMonthNumber', () => {
  describe('values outside the YearMonth type emit undefined', () => {
    test.each([0, 13])('month %i', async (value) => {
      const wrapper = await mountOn(NOW, {
        modelValue: createYearMonth(2025, 3),
      });

      await choose(month(wrapper), value);

      expect(lastEmittedModel(wrapper)).toBeUndefined();
      expect(wrapper.emitted('update:modelValue')).toHaveLength(1);
    });

    test.each([0, 10000])('year %i', async (value) => {
      const wrapper = await mountOn(NOW, {
        modelValue: createYearMonth(2025, 3),
      });

      await choose(year(wrapper), value);

      expect(lastEmittedModel(wrapper)).toBeUndefined();
      expect(wrapper.emitted('update:modelValue')).toHaveLength(1);
    });
  });

  describe('not limited to the past', () => {
    test('a year in the future emits the full value', async () => {
      const wrapper = await mountOn(NOW);

      await choose(month(wrapper), 3);
      await choose(year(wrapper), 2027);

      expect(lastEmittedModel(wrapper)).toEqual({ year: 2027, month: 3 });
    });

    test('a month in the future of the current year emits the full value', async () => {
      const wrapper = await mountOn(NOW);

      await choose(year(wrapper), 2026);
      await choose(month(wrapper), 12);

      expect(lastEmittedModel(wrapper)).toEqual({ year: 2026, month: 12 });
    });
  });
});
