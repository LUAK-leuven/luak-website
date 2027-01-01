// eslint-disable-next-line @typescript-eslint/no-unnecessary-type-parameters, @typescript-eslint/no-unused-vars
export const assert = <T extends true>() => {};

export type Equals<A, B> = A extends B ? (B extends A ? true : false) : false;
