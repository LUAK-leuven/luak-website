<script setup lang="ts">
  import Layout from '~/components/board/inventory/add-new-item/Layout.vue';
  import ChooseItemType from '~/components/board/inventory/add-new-item/steps/ChooseItemType.vue';
  import GearNewOrExisting from '~/components/board/inventory/add-new-item/steps/GearNewOrExisting.vue';
  import NewTopo from '~/components/board/inventory/add-new-item/steps/NewTopo.vue';
  import TopoNewOrExisting from '~/components/board/inventory/add-new-item/steps/TopoNewOrExisting.vue';
  import WIP from '~/components/board/inventory/add-new-item/WIP.vue';
  import { useSteps } from '~/composables/board/inventory/add-new-item/useSteps';
  import { steps } from '~/utils/board/inventory/add-new-item/Step';

  const { step } = useSteps({ initialValue: steps.ChooseItemType });
</script>
<template>
  <Layout v-model:step="step">
    <ChooseItemType v-if="step.id === 'ChooseItemType'" v-model:step="step" />
    <TopoNewOrExisting
      v-else-if="step.id === 'TopoNewOrExisting'"
      v-model:step="step" />
    <GearNewOrExisting
      v-else-if="step.id === 'GearNewOrExisting'"
      v-model:step="step" />
    <NewTopo v-else-if="step.id === 'NewTopo'" v-model:step="step" />
    <WIP v-else />
  </Layout>
</template>
