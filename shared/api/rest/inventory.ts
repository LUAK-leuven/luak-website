import * as z from 'zod';

import { type RentalId, rentalIdSchema } from '#shared/api/rest/rental/rental';
import {
  amountSchema,
  createDateTime,
  dateTimeSchema,
} from '#shared/types/common';

declare const _itemLostAmountBrand: unique symbol;
const itemLostAmountSchema = z
  .int()
  .min(1)
  .brand<typeof _itemLostAmountBrand>();
export type ItemLostAmount = z.infer<typeof itemLostAmountSchema>;
export const createItemLostAmount = (amount: number): ItemLostAmount =>
  itemLostAmountSchema.parse(amount);

const itemLostEventSchema = z.object({
  eventName: z.literal('ItemLostEvent'),
  rentalId: rentalIdSchema.optional(),
  lostAmount: itemLostAmountSchema,
});
export type ItemLostEvent = z.infer<typeof itemLostEventSchema>;
export const createItemLostEvent = (args: {
  rentalId?: RentalId;
  lostAmount: ItemLostAmount;
}): z.infer<typeof itemLostEventSchema> =>
  itemLostEventSchema.parse({
    eventName: 'ItemLostEvent',
    rentalId: args.rentalId,
    lostAmount: args.lostAmount,
  });

declare const _itemArchivedAmountBrand: unique symbol;
const itemArchivedAmountSchema = z
  .int()
  .min(1)
  .brand<typeof _itemArchivedAmountBrand>();
export type ItemArchivedAmount = z.infer<typeof itemArchivedAmountSchema>;
export const createItemArchivedAmount = (amount: number): ItemArchivedAmount =>
  itemArchivedAmountSchema.parse(amount);

const itemArchivedEventSchema = z.object({
  eventName: z.literal('ItemArchivedEvent'),
  amount: itemArchivedAmountSchema,
});
export type ItemArchivedEvent = z.infer<typeof itemArchivedEventSchema>;
export const createItemArchivedEvent = (amount: number): ItemArchivedEvent =>
  itemArchivedEventSchema.parse({
    eventName: 'ItemArchivedEvent',
    amount,
  });

export const itemEventSchema = z.discriminatedUnion('eventName', [
  itemLostEventSchema,
  itemArchivedEventSchema,
]);
export type ItemEvent = z.infer<typeof itemEventSchema>;

declare const _occurredOnBrand: unique symbol;
const occurredOnSchema = dateTimeSchema.brand<typeof _occurredOnBrand>();
export type OccurredOn = z.infer<typeof occurredOnSchema>;
export const createOccurredOn = (value: string): OccurredOn =>
  occurredOnSchema.parse(createDateTime(value));

export type InventoryItemEvent = ItemEvent & { occurredOn: OccurredOn };

declare const _initialAmountBrand: unique symbol;
const initialAmountSchema = amountSchema.brand<typeof _initialAmountBrand>();
export type InitialAmount = z.infer<typeof initialAmountSchema>;
export const createInitialAmount = (n: number): InitialAmount =>
  initialAmountSchema.parse(n);

declare const _totalAmountBrand: unique symbol;
const totalAmountSchema = amountSchema.brand<typeof _totalAmountBrand>();
export type TotalAmount = z.infer<typeof totalAmountSchema>;
export const createTotalAmount = (n: number): TotalAmount =>
  totalAmountSchema.parse(n);
