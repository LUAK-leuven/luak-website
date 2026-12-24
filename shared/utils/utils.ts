export function sum(array: number[]): number {
  return array.reduce((sum, current) => sum + current, 0);
}

export const sumOf = <T extends Record<K, number>, K extends keyof T>(
  array: T[],
  key: K,
): number => {
  return array.reduce((sum, current) => sum + current[key], 0);
};

export const sumBy = <T>(array: T[], getValue: (i: T) => number): number => {
  return array.reduce((sum, current) => sum + getValue(current), 0);
};

export const single = <T>(array: T[]): T => {
  if (array.length > 1)
    throw Error(
      'Cannot convert array containing multiple elements to a single element!',
    );
  else if (array.length === 0)
    throw Error('Cannot convert empty array to a single element!');
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  else return array[0]!;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const groupBy = <T, K extends keyof any>(
  arr: T[],
  getKey: (i: T) => K,
): Partial<Record<K, T[]>> => {
  const groups: Partial<Record<K, T[]>> = {};
  for (const item of arr) {
    const key = getKey(item);
    (groups[key] ??= []).push(item);
  }
  return groups;
};

export const getBy = <T extends Record<K, V>, K extends keyof T, V>(
  arr: T[],
  key: K,
  value: V,
): T => {
  const res = arr.find((x) => x[key] === value);
  if (res === undefined) {
    console.error('getBy:', arr);
    throw Error(
      // eslint-disable-next-line @typescript-eslint/restrict-template-expressions, @typescript-eslint/no-base-to-string
      `Could not find by ${key.toString()} with value ${value} in [${arr.join()}]`,
    );
  }
  return res;
};

export const findBy = <T extends Record<K, V>, K extends keyof T, V>(
  arr: T[] | undefined,
  key: K,
  value: V,
): T | undefined => {
  return arr?.find((x) => x[key] === value);
};

export const sleep = async (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const sortBy = <T extends Record<K, string>, K extends keyof T>(
  arr: T[],
  key: K,
) => {
  return arr.toSorted((a, b) =>
    a[key].toLowerCase() < b[key].toLowerCase()
      ? -1
      : a[key] === b[key]
        ? 0
        : 1,
  );
};

export const min = <T>(
  arr: T[],
  predicate: (a: T, b: T) => boolean = (a, b) => a < b,
): T | null => {
  return arr.reduce<T | null>((minVal, it) => {
    if (minVal === null) return it;
    return predicate(minVal, it) ? minVal : it;
  }, null);
};

export const entries = <K extends PropertyKey, V>(
  object: Record<K, V>,
): [K, V][] => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
  return Object.entries(object) as [K, V][];
};

export const uuidRegex = `[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}`;

const randomIndexOf = (arr: readonly unknown[]): number =>
  Math.floor(Math.random() * arr.length);

export const randomOf = <T>(arr: readonly T[]): T =>
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  arr[randomIndexOf(arr)]!;

export type FixedArray<
  T,
  N extends number,
  R extends readonly T[] = [],
> = R['length'] extends N ? R : FixedArray<T, N, readonly [...R, T]>;

export const randomSelection = <T>(arr: readonly T[], amount: number): T[] => {
  if (!Number.isInteger(amount))
    throw Error(`Amount must be an integer, got ${amount.toPrecision()}`);
  if (amount < 0 || amount > arr.length)
    throw Error(
      `Invalid amount: ${amount.toFixed()} for array of length ${arr.length.toFixed()}`,
    );

  if (amount === 0) return [];
  const i = randomIndexOf(arr);
  return [
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    arr[i]!,
    ...randomSelection(arr.slice(0, i).concat(arr.slice(i + 1)), amount - 1),
  ];
};

export const randomInt = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const randomBool = (probTrue: number = 0.5) => Math.random() < probTrue;

export const objectFrom = <K extends PropertyKey, V>(
  entries: [K, V][],
): Partial<Record<K, V>> => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
  return Object.fromEntries(entries) as Partial<Record<K, V>>;
};

export const createRecord = <K extends PropertyKey, V>(
  keys: readonly K[],
  initializeValue: (key: K) => V,
): Record<K, V> => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
  return Object.fromEntries(
    keys.map((key) => [key, initializeValue(key)]),
  ) as Record<K, V>;
};

export const regexEscape = (value: string): string =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const repeat = async (
  times: number,
  fn: () => Promise<void>,
): Promise<void> => {
  if (times <= 0) return;
  for (let i = 0; i < times; i++) {
    await fn();
  }
};

export type DeepPartial<T> =
  T extends Record<PropertyKey, unknown>
    ? {
        [P in keyof T]?: DeepPartial<T[P]>;
      }
    : T;
