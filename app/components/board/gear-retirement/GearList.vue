<script setup lang="ts">
  import type { GearRetirementInfo } from '#shared/api/rest/gear';
  import RetirementDate from '~/components/board/gear/retirementDate.vue';
  import LinkTo from '~/components/shared/LinkTo.vue';

  const props = defineProps<{
    items: GearRetirementInfo[];
  }>();

  const orderedItems = computed(() =>
    props.items.toSorted((a, b) => {
      if (a.retirementDate < b.retirementDate) return 1;
      else if (a.retirementDate === b.retirementDate) return 0;
      else return -1;
    }),
  );
</script>
<template>
  <p v-if="items.length === 0" class="text-center">
    No items retire in the selected period.
  </p>
  <template v-else>
    <table class="table table-zebra">
      <thead>
        <tr>
          <th>Item Name</th>
          <th>Amount</th>
          <th>Retirement Date</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item of orderedItems" :key="item.id">
          <td>
            <LinkTo
              :to="{ name: 'board-gear-id', params: { id: item.rentalItemId } }"
              :text="item.name" />
          </td>
          <td>{{ item.amount }}</td>
          <td>
            <RetirementDate
              :retirement-date="item.retirementDate"
              :is-archived="false" />
          </td>
        </tr>
      </tbody>
    </table>
  </template>
</template>
