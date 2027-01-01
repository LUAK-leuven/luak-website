import type { RentedAmount } from '#shared/api/rest/rental/rentedItem/RentedAmount';
import type {
  RentalItemId,
  RentalItemName,
  RentalItemType,
} from '#shared/api/rest/rentalItem';

export class RentedItem {
  readonly id: RentalItemId;
  readonly name: RentalItemName;
  readonly rentedAmount: RentedAmount;
  readonly returnedAmount: number;
  readonly lostAmount: number;
  readonly type: RentalItemType;

  constructor(args: {
    id: RentalItemId;
    name: RentalItemName;
    rentedAmount: RentedAmount;
    returnedAmount: number;
    lostAmount: number;
    type: RentalItemType;
  }) {
    this.id = args.id;
    this.name = args.name;
    this.rentedAmount = args.rentedAmount;
    this.returnedAmount = args.returnedAmount;
    this.lostAmount = args.lostAmount;
    this.type = args.type;
  }

  get outstandingAmount(): number {
    return this.rentedAmount - this.returnedAmount - this.lostAmount;
  }

  readonly isAnyReturned = (): boolean => {
    return this.returnedAmount > 0;
  };

  readonly isAllReturned = (): boolean => {
    return this.outstandingAmount === 0;
  };
}
