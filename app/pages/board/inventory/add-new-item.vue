<script setup lang="ts">
  import Layout from '~/components/board/inventory/add-new-item/Layout.vue';
  import ChooseItemType from '~/components/board/inventory/add-new-item/steps/ChooseItemType.vue';
  import GearNewOrExisting from '~/components/board/inventory/add-new-item/steps/GearNewOrExisting.vue';
  import NewGear from '~/components/board/inventory/add-new-item/steps/NewGear.vue';
  import NewRentalItem from '~/components/board/inventory/add-new-item/steps/NewRentalItem.vue';
  import NewTopo from '~/components/board/inventory/add-new-item/steps/NewTopo.vue';
  import SelectExistingRentalItem from '~/components/board/inventory/add-new-item/steps/SelectExistingRentalItem.vue';
  import { useSteps } from '~/composables/board/inventory/add-new-item/useSteps';

  const { stepId } = useSteps();
</script>
<template>
  <ChooseItemType v-if="stepId === 'ChooseItemType'" />
  <GearNewOrExisting v-else-if="stepId === 'GearNewOrExisting'" />
  <NewTopo v-else-if="stepId === 'NewTopo'" />
  <SelectExistingRentalItem v-else-if="stepId === 'SelectExistingRentalItem'" />
  <NewGear v-else-if="stepId === 'NewGear'" />
  <NewRentalItem v-else-if="stepId === 'NewRentalItem'" />
  <Layout v-else current-step="InvalidStepId">
    <p>Error: Unknown step</p>
  </Layout>
</template>
