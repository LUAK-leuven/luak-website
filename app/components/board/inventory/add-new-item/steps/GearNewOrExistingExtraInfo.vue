<template>
  <p>
    A <em>rental item</em> is an item that is available for rent within the
    system. It is different from an <em>inventory item</em>, which represents
    the actual physical item tracked in the inventory. The
    <em>rental item</em> serves as an extra layer of abstraction between what
    can be rented and our more detailed inventory.
  </p>
  <p>
    Whether you should to use an existing rental item or create a new one
    depends on the situation. Here are some examples:
  </p>

  <h3>Example 1: Carabiner</h3>
  <p>
    Members can rent 'a carabiner', we don't care which specific one they get.
    So we use the 'Carabiner' rental item for all our carabiners.
  </p>
  <p>
    <em>Rental item:</em> Carabiner
    <br />
    <em>Inventory items:</em> 3 orange Petzl Attaches bought in 2022, 1 petzl
    william from 2018, ...
  </p>
  <p>
    => Adding a carabiner to the inventory means associating it with the
    existing 'Carabiner' rental item.
  </p>

  <h3>Example 2: Rope</h3>
  <p>
    Our ropes are uniquely identified by their codes. We want to be able to
    track exactly which rope is rented out, so each rope has its own rental
    item.
  </p>
  <p>
    <em>Rental item:</em> Single rope with code 001
    <br />
    <em>Inventory item:</em> Single rope with code 001
  </p>
  <p>
    Now, at this point you might think each new rope needs a new rental item.
    But when a code from a retired rope is reused, we should also reuse the
    existing rental item for that code. This is because rental items always have
    a unique name (so creating a new rental item with the same name as an
    existing one will fail).
  </p>
</template>
