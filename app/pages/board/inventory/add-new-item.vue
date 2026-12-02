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
    <ChooseItemType
      v-if="step.id === 'ChooseItemType'"
      @update-step="step = $event" />
    <TopoNewOrExisting
      v-else-if="step.id === 'TopoNewOrExisting'"
      @update-step="step = $event" />
    <GearNewOrExisting
      v-else-if="step.id === 'GearNewOrExisting'"
      @update-step="step = $event" />
    <NewTopo v-else-if="step.id === 'NewTopo'" @next="step = steps.WIP" />
    <WIP v-else />
  </Layout>
</template>
