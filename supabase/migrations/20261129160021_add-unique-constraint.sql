alter table "public"."RentalItems"
add constraint "unique_rental_item_name" unique ("name");


alter table "public"."Topos" drop constraint "Topos_Inventory_id_fkey";
alter table "public"."Topos" add constraint "Topos_Inventory_id_fkey" FOREIGN KEY (id) REFERENCES "public"."Inventory"(id) ON DELETE CASCADE not valid;
alter table "public"."Topos" validate constraint "Topos_Inventory_id_fkey";

alter table "public"."GearInventory" drop constraint "GearInventory_Inventory_id_fkey";
alter table "public"."GearInventory" add constraint "GearInventory_Inventory_id_fkey" FOREIGN KEY (id) REFERENCES "public"."Inventory"(id) ON DELETE CASCADE not valid;
alter table "public"."GearInventory" validate constraint "GearInventory_Inventory_id_fkey";