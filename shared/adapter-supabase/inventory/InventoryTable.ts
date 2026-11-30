export const table = 'Inventory';
export const id = 'id';
export const events = 'InventoryItemEvents(event, occured_on)';
export const amount = 'amount';

export const entity = `${table}(${amount}, ${events})`;

export type InventoryEntity = {
  amount: number;
  InventoryItemEvents: {
    event: NonNullable<globalThis.Json>;
    occured_on: string;
  }[];
};
