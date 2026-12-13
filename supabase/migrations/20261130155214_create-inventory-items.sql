-- Move amount column from Topos and GearInventory to Inventory

alter table "public"."Inventory" add column "amount" int2;

update only "public"."Inventory" i
set amount = t.amount
from only "public"."Topos" t
where i.id = t.id;

update only "public"."Inventory" i
set amount = gi.amount
from only "public"."GearInventory" gi
where i.id = gi.id;

alter table "public"."Topos" drop column amount;
alter table "public"."GearInventory" drop column amount;

alter table "public"."Inventory" alter column "amount" set not null;


-- Functions for creating inventory items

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
  insert into "public"."Inventory" ("rental_item_id", "amount")
  values (p_rental_item_id, 1)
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
    "languages"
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
    p_languages
  );
  
  return v_inventory_item_id;
END;$function$
;

CREATE OR REPLACE FUNCTION "public"."create_gear_item" (
  p_rental_item_id uuid,
  p_details text,
  p_purchase_date date,
  p_production_date date,
  p_amount int2,
  p_lifespan_in_years int2
) RETURNS uuid LANGUAGE plpgsql
AS $function$
DECLARE
  v_inventory_item_id uuid;
BEGIN
  -- Validation
  if p_rental_item_id is null then
    raise exception 'Rental item ID cannot be null';
  end if;
  if p_details is null then
    raise exception 'Details cannot be null';
  end if;
  if p_purchase_date is null then
    raise exception 'Purchase date cannot be null';
  end if;
  if p_amount is null then
    raise exception 'Amount cannot be null';
  end if;
  if p_amount <= 0 then
    raise exception 'Amount must be greater than zero';
  end if;
  if p_lifespan_in_years is null then
    raise exception 'Lifespan in years cannot be null';
  end if;
  if p_lifespan_in_years < 0 then
    raise exception 'Lifespan in years must be greater than or equal to zero';
  end if;
  
  -- Inventory Row
  insert into "public"."Inventory" ("rental_item_id", "amount")
  values (p_rental_item_id, p_amount)
  returning "id" into v_inventory_item_id;

  -- Topos Row
  insert into "public"."GearInventory" (
    "id",
    "details",
    "purchase_date",
    "production_date",
    "lifespan"
  )
  values (
    v_inventory_item_id,
    p_details,
    p_purchase_date,
    p_production_date,
    p_lifespan_in_years
  );
  
  return v_inventory_item_id;
END;$function$
;

create or replace function "public"."create_topo_with_rental_item" (
  p_rental_item_name text,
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
)
returns JSON
language plpgsql
as $function$
declare
  v_inventory_item_id uuid;
  v_rental_item_id uuid;
begin
  -- Validation for rental item
  if p_rental_item_name is null then
    raise exception 'Rental item name cannot be null';
  end if;

  -- Verify that the rental item name doesn't already exist
  if exists (select 1 from "public"."RentalItems" where "name" = p_rental_item_name) then
    raise exception 'Duplicate rental item name';
  end if;

  -- Rental Item Row
  insert into "public"."RentalItems" ("name", "deposit_fee", "item_type")
  values (p_rental_item_name, 500, 'topo')
  returning "id" into v_rental_item_id;

  -- Inventory Row
  v_inventory_item_id := create_topo(
    v_rental_item_id,
    p_title,
    p_authors,
    p_countries,
    p_year_published,
    p_condition,
    p_types_of_climbing,
    p_tags,
    p_place_in_library,
    p_details,
    p_languages
  );

  return json_build_object(
        'r_inventory_item_id', v_inventory_item_id,
        'r_rental_item_id', v_rental_item_id
    );
end;$function$
;