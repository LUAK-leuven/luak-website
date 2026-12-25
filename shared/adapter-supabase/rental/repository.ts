import type { SupabaseClient } from '@supabase/supabase-js';
import { object as zodObject, string as zodString } from 'zod';

import { outstandingAmountOf } from '#shared/adapter-supabase/rental/outstandingAmount';
import * as RentedItems from '#shared/adapter-supabase/rental/RentedItemsTable';
import type { RentalForItem } from '#shared/api/rest/gear';
import { createBorrowDate } from '#shared/api/rest/rental/BorrowDate';
import {
  createRentalId,
  type RentalSummary,
} from '#shared/api/rest/rental/rental';
import { createRentalMemberName } from '#shared/api/rest/rental/RentalMemberName';
import { createReturnDate } from '#shared/api/rest/rental/ReturnDate';
import {
  createRentalItemId,
  createRentalItemName,
  type RentalItemId,
  rentalItemTypeSchema,
} from '#shared/api/rest/rentalItem';
import { Rental } from '#shared/domain/rental/Rental';
import { RentedItem } from '#shared/domain/rental/RentedItem';
import type { RentalRepository } from '#shared/domain/rental/repository';
import type { Database } from '#shared/types/database.types';
import { getFullName } from '~/services/userService';

export class SupabaseRentalRepository implements RentalRepository {
  constructor(private readonly supabaseClient: SupabaseClient<Database>) {}

  async getRentalsFor(rentalItemId: RentalItemId): Promise<RentalForItem[]> {
    const { data } = await this.supabaseClient
      .from(RentedItems.table)
      .select(
        `
          ${RentedItems.availabilityColumns},
          Rentals(id, member:Users!member_id(first_name, last_name), contact_info)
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

  private async getAllRentalsData() {
    const { data } = await this.supabaseClient
      .from('Rentals')
      .select(
        `
          id,
          member:Users!Rentals_member_id_fkey (
            first_name,
            last_name
          ),
          date_return,
          date_borrow,
          contact_info,
          deposit_returned,
          deposit,
          RentedItems(
            rented_amount,
            returned_amount,
            lost_amount,
            RentalItems(id, name, item_type)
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
          rentedAmount: item.rented_amount,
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
    } | null;
    contact_info: string | null;
  };
}): RentalForItem => ({
  id: createRentalId(rental.Rentals.id),
  rentedAmount: outstandingAmountOf(rental),
  memberName: createRentalMemberName(mapContactInfo(rental.Rentals).fullName),
});

export const mapContactInfo = (args: {
  member: {
    first_name: string;
    last_name: string;
    email?: string;
    phone_number?: string | null;
  } | null;
  contact_info: string | null;
}): ContactInfo => {
  if (args.member) return contactInfoFromMember(args.member);
  if (args.contact_info) return contactInfoFromJsonString(args.contact_info);
  return {
    fullName: createRentalMemberName('Failed to get contact info'),
    email: undefined,
    phoneNumber: undefined,
  };
};

const contactInfoFromMember = (member: {
  first_name: string;
  last_name: string;
  email?: string;
  phone_number?: string | null;
}): ContactInfo => {
  return {
    fullName: createRentalMemberName(getFullName(member)),
    email: member.email,
    phoneNumber: member.phone_number ?? undefined,
  };
};

const contactInfoFromJsonString = (jsonString: string): ContactInfo => {
  const parsed = contactInfoSchema.parse(JSON.parse(jsonString));
  return {
    fullName: createRentalMemberName(parsed.fullName),
    email: parsed.email,
    phoneNumber: parsed.phoneNumber,
  };
};

const contactInfoSchema = zodObject({
  fullName: zodString().nonempty(),
  email: zodString().nonempty().optional(),
  phoneNumber: zodString().nonempty().optional(),
});
