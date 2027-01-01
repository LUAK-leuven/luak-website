import dayjs from 'dayjs';

import type { BorrowDate } from '#shared/api/rest/rental/BorrowDate';
import type { ContactInfo } from '#shared/api/rest/rental/ContactInfo';
import type { DepositFee } from '#shared/api/rest/rental/DepositFee';
import { MemberId } from '#shared/api/rest/rental/MemberId';
import type { RentalId } from '#shared/api/rest/rental/rental';
import { RentalStatus } from '#shared/api/rest/rental/RentalStatus';
import type { ReturnDate } from '#shared/api/rest/rental/ReturnDate';
import type { UserId } from '#shared/api/rest/user';
import type { RentedItem } from '#shared/domain/rental/RentedItem';
import { require } from '#shared/domain/validation/require';

export class Rental {
  readonly id: RentalId;
  readonly depositReturned: boolean;
  readonly rentedItems: RentedItem[];
  readonly borrowDate: BorrowDate;

  constructor(args: {
    id: RentalId;
    depositReturned: boolean;
    rentedItems: RentedItem[];
    borrowDate: BorrowDate;
  }) {
    this.id = args.id;
    this.depositReturned = args.depositReturned;
    this.rentedItems = args.rentedItems;
    this.borrowDate = args.borrowDate;
  }

  get status(): RentalStatus {
    if (this.isReserved()) return RentalStatus.reserved;

    let isAllReturned = true;
    let isAnyReturned = false;
    for (const item of this.rentedItems) {
      if (!item.isAllReturned()) isAllReturned = false;
      if (item.isAnyReturned()) isAnyReturned = true;
    }

    if (this.depositReturned && isAllReturned) return RentalStatus.returned;
    if (this.depositReturned || isAnyReturned)
      return RentalStatus.partiallyReturned;
    return RentalStatus.notReturned;
  }

  private readonly isReserved = (): boolean => {
    return this.borrowDate > this.today();
  };

  private readonly today = () => dayjs().format('YYYY-MM-DD');
}

export class ActiveRental extends Rental {
  readonly memberId: MemberId;
  readonly contactInfo: ContactInfo | undefined;
  readonly boardMemberId: UserId;
  readonly returnDate: ReturnDate;
  readonly comments: string;
  readonly depositFee: DepositFee;
  readonly paymentMethod: PaymentMethod;

  constructor(args: {
    id: RentalId;
    memberId: MemberId;
    contactInfo: ContactInfo | undefined;
    boardMemberId: UserId;
    rentedItems: RentedItem[];
    borrowDate: BorrowDate;
    returnDate: ReturnDate;
    comments: string;
    depositFee: DepositFee;
    paymentMethod: PaymentMethod;
    depositReturned: boolean;
  }) {
    super(args);

    this.memberId = args.memberId;
    this.contactInfo = args.contactInfo;
    this.boardMemberId = args.boardMemberId;
    this.returnDate = args.returnDate;
    this.comments = args.comments;
    this.depositFee = args.depositFee;
    this.paymentMethod = args.paymentMethod;

    this.validate();
  }

  private readonly validate = () => {
    if (this.memberId === MemberId.nonMember) {
      require(this.contactInfo !==
        undefined, 'ContactInfo is required for a non member');
    } else {
      require(this.contactInfo ===
        undefined, 'ContactInfo cannot be defined for a known member');
    }
  };
}
