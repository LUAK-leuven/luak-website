<script setup lang="ts">
  import { breakpointsTailwind, useBreakpoints } from '@vueuse/core';
  import dayjs from 'dayjs';

  import type {
    GearInventoryDetails,
    ProductionDate,
    PurchaseDate,
  } from '#shared/api/rest/gear';
  import InventoryTableItem from '~/components/board/gear/inventoryTableItem.vue';
  import RetirementDate from '~/components/board/gear/retirementDate.vue';
  import ItemHistory from '~/components/board/inventory/details/ItemHistory.vue';

  const props = defineProps<{
    inventory: GearInventoryDetails['inventory'];
  }>();

  const sortedInventory = computed(() => {
    return props.inventory.toSorted((a, b) => {
      if (a.isArchived && !b.isArchived) return 1;
      if (!a.isArchived && b.isArchived) return -1;
      if (a.isArchived && b.isArchived) {
        if (
          a.retirementDate === 'infinite' ||
          a.retirementDate === 'missing info'
        )
          return 1;
        if (
          b.retirementDate === 'infinite' ||
          b.retirementDate === 'missing info'
        )
          return -1;
        return dayjs(a.retirementDate).isBefore(b.retirementDate) ? 1 : -1;
      }
      if (
        a.retirementDate === 'infinite' ||
        a.retirementDate === 'missing info'
      )
        return -1;
      if (
        b.retirementDate === 'infinite' ||
        b.retirementDate === 'missing info'
      )
        return 1;
      return dayjs(a.retirementDate).isBefore(b.retirementDate) ? -1 : 1;
    });
  });

  const bp = useBreakpoints(breakpointsTailwind);
  const lg = computed(() => bp.lg.value);

  const formatDate = (
    date: ProductionDate | PurchaseDate | undefined,
  ): string => {
    if (date === undefined) return '';
    return dayjs(date).format('MMM YYYY');
  };

  const displayPurchaseDate = (args: {
    purchaseDate: PurchaseDate | undefined;
    productionDate: ProductionDate | undefined;
  }) => {
    if (args.purchaseDate !== undefined)
      return dayjs(args.purchaseDate).format('DD-MM-YYYY');
    if (args.productionDate !== undefined)
      return `> ${dayjs(args.productionDate).format('DD-MM-YYYY')}`;
    return '??';
  };
</script>
<template>
  <ClientOnly>
    <div
      class="grid border rounded-sm overflow-x-scroll grid-cols-[3fr_1fr_2fr] lg:grid-cols-[4fr_1fr_2fr_2fr_2fr]">
      <b class="border px-1">Details</b>
      <b class="border px-1">Amount</b>
      <b v-if="lg" class="border px-1">Production date</b>
      <b v-if="lg" class="border px-1">Purchase date</b>
      <b class="border px-1"> Retirement date </b>
      <div
        v-for="{
          id,
          details,
          initialAmount,
          totalAmount,
          productionDate,
          purchaseDate,
          retirementDate,
          events,
          isArchived,
        } of sortedInventory"
        :key="id"
        class="contents"
        data-testId="inventory-row">
        <InventoryTableItem :is-archived="isArchived">
          {{ details }}
        </InventoryTableItem>
        <InventoryTableItem :is-archived="isArchived" data-testId="amount">
          {{ totalAmount }}
        </InventoryTableItem>
        <InventoryTableItem v-if="lg" :is-archived="isArchived">
          {{ formatDate(productionDate) }}
        </InventoryTableItem>
        <InventoryTableItem v-if="lg" :is-archived="isArchived">
          {{ formatDate(purchaseDate) }}
        </InventoryTableItem>
        <InventoryTableItem :is-archived="isArchived">
          <RetirementDate
            :retirement-date="retirementDate"
            :is-archived="isArchived" />
        </InventoryTableItem>

        <InventoryTableItem
          class="col-span-full border-t-0"
          :is-archived="isArchived">
          <ItemHistory
            :events="events"
            :purchase-date="
              displayPurchaseDate({ purchaseDate, productionDate })
            "
            :initial-amount="initialAmount" />
        </InventoryTableItem>
      </div>
    </div>
  </ClientOnly>
</template>
