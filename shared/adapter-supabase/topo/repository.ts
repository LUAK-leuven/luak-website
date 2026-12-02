import type { SupabaseClient } from '@supabase/supabase-js';

import * as InventoryTable from '#shared/adapter-supabase/inventory/InventoryTable';
import { mapInventoryAmount } from '#shared/adapter-supabase/inventory/repository';
import {
  type ExistingTopoLibraryValues,
  type PlaceInLibrary,
  TopoCondition,
  type TopoDetails,
  type TopoId,
  type TopoLibraryItem,
  type UnsavedTopo,
  unsavedTopoSchema,
} from '#shared/api/rest/topo';
import {
  createAuthor,
  createClimbingType,
  createCountry,
  createDetails,
  createLanguage,
  createPlaceInLibrary,
  createTag,
  createTitle,
  createTopoId,
  createYearPublished,
} from '#shared/api/rest/topo';
import type { TopoRepository } from '#shared/domain/topo/repository';
import type { Database } from '#shared/types/database.types';

type TopoRow = Database['public']['Tables']['Topos']['Row'];

export class SupabaseTopoRepository implements TopoRepository {
  constructor(private readonly supabaseClient: SupabaseClient<Database>) {}

  async getDetails(topoId: TopoId): Promise<TopoDetails> {
    const { data: topo } = await this.supabaseClient
      .from('Topos')
      .select(`*, ${InventoryTable.entity}`)
      .eq('id', topoId)
      .single()
      .throwOnError();

    return mapTopo(topo);
  }

  async getTopoLibrary(): Promise<TopoLibraryItem[]> {
    const { data } = await this.supabaseClient
      .from('Topos')
      .select(`*, ${InventoryTable.entity}`)
      .throwOnError();

    return data.map(mapTopo);
  }

  async create(topo: UnsavedTopo): Promise<TopoId> {
    const validation = unsavedTopoSchema.safeParse(topo);
    if (validation.error)
      throw new Error('Invalid topo', { cause: validation.error });

    const { data } = await this.supabaseClient
      .rpc('create_topo', {
        p_rental_item_id: topo.rentalItemId,
        p_title: topo.title,
        p_authors: topo.authors,
        p_countries: topo.countries,
        // @ts-expect-error: type generation doesn't work for nullable function types
        p_year_published: topo.yearPublished ?? null,
        p_condition: mapTopoConditionToDb(topo.condition),
        p_types_of_climbing: topo.typesOfClimbing,
        p_tags: topo.tags,
        p_place_in_library: topo.placeInLibrary,
        // @ts-expect-error: type generation doesn't work for nullable function types
        p_details: topo.details ?? null,
        p_languages: topo.languages,
      })
      .throwOnError();

    return createTopoId(data);
  }

  async getDistinctTopoLibraryValues(): Promise<ExistingTopoLibraryValues> {
    const { data } = await this.supabaseClient
      .from('Topos')
      .select(`countries, types_of_climbing, place_in_library, languages`)
      .throwOnError();

    const countries = Array.from(new Set(data.flatMap((it) => it.countries)));
    const typesOfClimbing = Array.from(
      new Set(data.flatMap((it) => it.types_of_climbing)),
    );
    const placesInLibrary = Array.from(
      new Set(data.map((it) => it.place_in_library)),
    );
    const languages = Array.from(new Set(data.flatMap((it) => it.languages)));

    return {
      countries: countries.map(createCountry),
      typesOfClimbing: typesOfClimbing.map(createClimbingType),
      placesInLibrary: placesInLibrary
        .map(mapPlaceInLibrary)
        .filter((it) => it !== undefined),
      languages: languages.map(createLanguage),
    };
  }
}

const mapAuthors = (authors: TopoRow['authors']) =>
  authors.map((it) => createAuthor(it));

const mapCountries = (countries: TopoRow['countries']) =>
  countries.map((it) => createCountry(it));

const mapTags = (tags: TopoRow['tags']) =>
  tags.map((it) => createTag(it.trim()));

const mapClimbingTypes = (typesOfClimbing: TopoRow['types_of_climbing']) =>
  typesOfClimbing.map((it) => createClimbingType(it));

const mapYearPublished = (yearPublished: TopoRow['year_published']) =>
  yearPublished === null ? undefined : createYearPublished(yearPublished);

export const mapTopoCondition = (
  condition: Database['public']['Enums']['topo_condition'] | null,
): TopoCondition => {
  switch (condition) {
    case null:
      return undefined;
    case 'as_good_as_new':
      return TopoCondition.asGoodAsNew;
    case 'good':
      return TopoCondition.good;
    case 'used':
      return TopoCondition.used;
    case 'damaged':
      return TopoCondition.damaged;
    case 'falling_appart':
      return TopoCondition.fallingApart;
  }
};

const mapDetails = (details: TopoRow['details']) => {
  if (details === null) return undefined;
  const trimmedDetails = details.trim();
  if (trimmedDetails === '') return undefined;
  return createDetails(details.trim());
};

const mapLanguages = (languages: TopoRow['languages']) =>
  languages.map((it) => createLanguage(it));

const mapPlaceInLibrary = (
  place_in_library: string,
): PlaceInLibrary | undefined => {
  const trimmedPlace = place_in_library.trim();
  if (trimmedPlace === '') return undefined;
  return createPlaceInLibrary(trimmedPlace);
};

const mapTopoConditionToDb = (
  value: TopoCondition,
): Database['public']['Enums']['topo_condition'] => {
  switch (value) {
    case TopoCondition.asGoodAsNew:
      return 'as_good_as_new';
    case TopoCondition.good:
      return 'good';
    case TopoCondition.used:
      return 'used';
    case TopoCondition.damaged:
      return 'damaged';
    case TopoCondition.fallingApart:
      return 'falling_appart';
    default:
      // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
      throw new Error(`Unsupported TopoCondition value: ${value}`);
  }
};

const mapTopo = (
  topo: TopoRow & {
    Inventory: InventoryTable.InventoryEntity;
  },
): TopoDetails => {
  return {
    id: createTopoId(topo.id),
    title: createTitle(topo.title),
    authors: mapAuthors(topo.authors),
    details: mapDetails(topo.details),
    condition: mapTopoCondition(topo.condition),
    countries: mapCountries(topo.countries),
    tags: mapTags(topo.tags),
    placeInLibrary: mapPlaceInLibrary(topo.place_in_library),
    typesOfClimbing: mapClimbingTypes(topo.types_of_climbing),
    yearPublished: mapYearPublished(topo.year_published),
    languages: mapLanguages(topo.languages),
    amount: mapInventoryAmount(topo.Inventory),
  };
};
