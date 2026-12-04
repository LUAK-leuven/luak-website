import type { SupabaseClient } from '@supabase/supabase-js';
import { object as zodObject, string as zodString } from 'zod';

import { outstandingAmountOf } from '#shared/adapter-supabase/rental/outstandingAmount';
import * as RentedItems from '#shared/adapter-supabase/rental/RentedItemsTable';
import {
  createRentalId,
  createRentalMemberName,
} from '#shared/api/rest/rental';
import type { RentalItemId } from '#shared/api/rest/rental/rentalItem';
import type { RentalForItem } from '#shared/domain/rental/rental';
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

    return data.map(mapRental).filter((rental) => rental.rentedAmount > 0);
  }
}

export const mapRental = (rental: {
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
    fullName: 'Failed to get contact info',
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
    fullName: getFullName(member),
    email: member.email,
    phoneNumber: member.phone_number ?? undefined,
  };
};

const contactInfoFromJsonString = (jsonString: string): ContactInfo => {
  const parsed = contactInfoSchema.parse(JSON.parse(jsonString));
  return {
    fullName: parsed.fullName,
    email: parsed.email,
    phoneNumber: parsed.phoneNumber,
  };
};

const contactInfoSchema = zodObject({
  fullName: zodString().nonempty(),
  email: zodString().nonempty().optional(),
  phoneNumber: zodString().nonempty().optional(),
});
