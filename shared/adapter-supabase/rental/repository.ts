import type { SupabaseClient } from '@supabase/supabase-js';
import * as z from 'zod';

import { outstandingAmountOf } from '#shared/adapter-supabase/rental/outstandingAmount';
import * as RentalItems from '#shared/adapter-supabase/rental/RentalItemTable';
import * as RentedItems from '#shared/adapter-supabase/rental/RentedItemsTable';
import type { RentalForItem } from '#shared/api/rest/gear';
import { createBorrowDate } from '#shared/api/rest/rental/BorrowDate';
import {
  type ContactInfo,
  createContactInfo,
} from '#shared/api/rest/rental/ContactInfo';
import { MemberId } from '#shared/api/rest/rental/MemberId';
import {
  createRentalId,
  type RentalId,
  type RentalSummary,
} from '#shared/api/rest/rental/rental';
import { createRentedAmount } from '#shared/api/rest/rental/rentedItem/RentedAmount';
import { createReturnDate } from '#shared/api/rest/rental/ReturnDate';
import {
  createRentalItemId,
  createRentalItemName,
  type RentalItemId,
  rentalItemTypeSchema,
} from '#shared/api/rest/rentalItem';
import { ActiveRental, Rental } from '#shared/domain/rental/Rental';
import { RentedItem } from '#shared/domain/rental/RentedItem';
import type { RentalRepository } from '#shared/domain/rental/repository';
import type { Database } from '#shared/types/database.types';
import { getFullName } from '~/services/userService';

const Rentals = {
  table: 'Rentals',
  id: 'id',
  borrowDate: 'date_borrow',
  returnDate: 'date_return',
  depositReturned: 'deposit_returned',
  deposit: 'deposit',
  contactInfoFields: `member:Users!member_id(first_name, last_name, email, phone_number), contact_info`,
} as const;

export class SupabaseRentalRepository implements RentalRepository {
  constructor(private readonly supabaseClient: SupabaseClient<Database>) {}

  async getRentalsFor(rentalItemId: RentalItemId): Promise<RentalForItem[]> {
    const { data } = await this.supabaseClient
      .from(RentedItems.table)
      .select(
        `
          ${RentedItems.availabilityColumns},
          ${Rentals.table}(
            ${Rentals.id},
            ${Rentals.contactInfoFields}
          )
        `,
      )
      .eq('rental_item_id', rentalItemId)
      .throwOnError();

    return data
      .map(mapRentalForItem)
      .filter((rental) => rental.rentedAmount > 0);
  }

  async getAllRentals(): Promise<RentalSummary[]> {
    const data = await this.getAllRentalsData();
    return data.map(mapRentalSummary);
  }

  async save(rental: Rental): Promise<RentalId> {
    if (!(rental instanceof ActiveRental)) throw new Error('Not implemented');

    const { data } = await this.supabaseClient
      .rpc('create_rental', {
        p_board_member_id: rental.boardMemberId,
        // @ts-expect-error: type generation doesn't work for nullable function types
        p_member_id:
          rental.memberId === MemberId.nonMember ? null : rental.memberId,
        p_date_borrow: rental.borrowDate,
        p_date_return: rental.returnDate,
        p_deposit: rental.depositFee,
        p_items: rental.rentedItems.map((item) => ({
          item_id: item.id,
          rented_amount: item.rentedAmount,
        })),
        p_payment_method: rental.paymentMethod,
        // @ts-expect-error: type generation doesn't work for nullable function types
        p_contact_info: rental.contactInfo
          ? JSON.stringify(rental.contactInfo)
          : null,
        p_comments: rental.comments,
      })
      .throwOnError();

    return createRentalId(data);
  }

  private async getAllRentalsData() {
    const { data } = await this.supabaseClient
      .from(Rentals.table)
      .select(
        `
          ${Rentals.id},
          ${Rentals.contactInfoFields},
          ${Rentals.returnDate},
          ${Rentals.borrowDate},
          ${Rentals.depositReturned},
          ${Rentals.deposit},
          ${RentedItems.table}(
            ${RentedItems.availabilityColumns},
            ${RentalItems.table}(
              ${RentalItems.id},
              ${RentalItems.name},
              ${RentalItems.type}
            )
          )
        `,
      )
      .throwOnError();
    return data;
  }
}

type RentalSummaryData = Awaited<
  ReturnType<SupabaseRentalRepository['getAllRentalsData']>
>[number];

const mapRentalSummary = (args: RentalSummaryData): RentalSummary => {
  return {
    id: createRentalId(args.id),
    memberName: mapContactInfo(args).fullName,
    status: mapRental(args).status,
    borrowDate: createBorrowDate(args.date_borrow),
    returnDate: createReturnDate(args.date_return),
  };
};

const mapRental = (args: {
  id: string;
  date_borrow: string;
  deposit_returned: boolean;
  RentedItems: {
    rented_amount: number;
    returned_amount: number;
    lost_amount: number;
    RentalItems: {
      id: string;
      name: string;
      item_type: 'topo' | 'gear';
    };
  }[];
}): Rental => {
  return new Rental({
    id: createRentalId(args.id),
    depositReturned: args.deposit_returned,
    rentedItems: args.RentedItems.map<RentedItem>(
      (item) =>
        new RentedItem({
          id: createRentalItemId(item.RentalItems.id),
          name: createRentalItemName(item.RentalItems.name),
          rentedAmount: createRentedAmount(item.rented_amount),
          returnedAmount: item.returned_amount,
          lostAmount: item.lost_amount,
          type: rentalItemTypeSchema.parse(item.RentalItems.item_type),
        }),
    ),
    borrowDate: createBorrowDate(args.date_borrow),
  });
};

export const mapRentalForItem = (rental: {
  rented_amount: number;
  returned_amount: number;
  lost_amount: number;
  Rentals: {
    id: string;
    member: {
      first_name: string;
      last_name: string;
      email: string;
      phone_number: string | null;
    } | null;
    contact_info: string | null;
  };
}): RentalForItem => ({
  id: createRentalId(rental.Rentals.id),
  rentedAmount: outstandingAmountOf(rental),
  memberName: mapContactInfo(rental.Rentals).fullName,
});

export const mapContactInfo = (args: {
  member: {
    first_name: string;
    last_name: string;
    email: string;
    phone_number: string | null;
  } | null;
  contact_info: string | null;
}): ContactInfo => {
  if (args.member) return contactInfoFromMember(args.member);
  if (args.contact_info) return contactInfoFromJsonString(args.contact_info);
  throw new Error('Failed to get contact info');
};

const contactInfoFromMember = (member: {
  first_name: string;
  last_name: string;
  email?: string;
  phone_number?: string | null;
}): ContactInfo => {
  return createContactInfo({
    fullName: getFullName(member),
    email: member.email,
    phoneNumber: member.phone_number ?? undefined,
  });
};

const contactInfoFromJsonString = (jsonString: string): ContactInfo => {
  const parsed = contactInfoSchema.parse(JSON.parse(jsonString));
  return createContactInfo({
    fullName: parsed.fullName,
    email: parsed.email,
    phoneNumber: parsed.phoneNumber,
  });
};

const contactInfoSchema = z.object({
  fullName: z.string().nonempty(),
  email: z.string().nonempty().optional(),
  phoneNumber: z.string().nonempty().optional(),
});
