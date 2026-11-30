CREATE OR REPLACE FUNCTION "public"."create_topo" (
  p_rental_item_id uuid,
  p_title text,
  p_authors text[],
  p_countries text[],
  p_year_published int2,
  p_condition topo_condition,
  p_types_of_climbing text[],
  p_tags text[],
  p_place_in_library text,
  p_details text,
  p_languages text[]
) RETURNS uuid LANGUAGE plpgsql
AS $function$
DECLARE
  v_inventory_item_id uuid;
BEGIN
  -- Validation
  if p_rental_item_id is null then
    raise exception 'Rental item ID cannot be null';
  end if;
  if p_title is null then
    raise exception 'Title cannot be null';
  end if;
  if p_authors is null then
    raise exception 'Authors cannot be null';
  end if;
  if p_countries is null then
    raise exception 'Countries cannot be null';
  end if;
  if p_year_published is null then
    raise exception 'Year published cannot be null';
  end if;
  if p_year_published < 0 then
    raise exception 'Year published cannot be negative';
  end if;
  if p_condition is null then
    raise exception 'Condition cannot be null';
  end if;
  if p_types_of_climbing is null then
    raise exception 'Types of climbing cannot be null';
  end if;
  if array_length(p_types_of_climbing, 1) = 0 then
    raise exception 'Types of climbing cannot be empty';
  end if;
  if p_tags is null then
    raise exception 'Tags cannot be null';
  end if;
  if p_place_in_library is null then
    raise exception 'Place in library cannot be null';
  end if;
  if p_languages is null then
    raise exception 'Languages cannot be null';
  end if;
  if array_length(p_languages, 1) = 0 then
    raise exception 'Languages cannot be empty';
  end if;
  
  -- Inventory Row
  insert into "public"."Inventory" ("rental_item_id")
  values (p_rental_item_id)
  returning "id" into v_inventory_item_id;

  -- Topos Row
  insert into "public"."Topos" (
    "id",
    "title",
    "authors",
    "countries",
    "year_published",
    "condition",
    "types_of_climbing",
    "tags",
    "place_in_library",
    "details",
    "languages",
    "amount"
  )
  values (
    v_inventory_item_id,
    p_title,
    p_authors,
    p_countries,
    p_year_published,
    p_condition,
    p_types_of_climbing,
    p_tags,
    p_place_in_library,
    p_details,
    p_languages,
    1
  );
  
  return v_inventory_item_id;
END;$function$
;