import dayjs from 'dayjs';
import * as z from 'zod';

declare const _dateBrand: unique symbol;
export const dateSchema = z.iso.date().brand<typeof _dateBrand>();
export type Date = z.infer<typeof dateSchema>;

declare const _dateTimeBrand: unique symbol;
export const dateTimeSchema = z.iso.datetime().brand<typeof _dateTimeBrand>();
export type DateTime = z.infer<typeof dateTimeSchema>;
export const createDateTime = (value: string): DateTime => {
  return dateTimeSchema.parse(dayjs(value).toISOString());
};

declare const _amountBrand: unique symbol;
export const amountSchema = z.int().nonnegative().brand<typeof _amountBrand>();
export type Amount = z.infer<typeof amountSchema>;

declare const _yearBrand: unique symbol;
export const yearSchema = z
  .int()
  .positive()
  .max(9999)
  .brand<typeof _yearBrand>();
export type Year = z.infer<typeof yearSchema>;
export const createYear = (year: number): Year => yearSchema.parse(year);

export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type YearMonth = {
  year: Year;
  month: Month;
};
export const createYearMonth = (year: number, month: Month): YearMonth => ({
  year: createYear(year),
  month,
});
