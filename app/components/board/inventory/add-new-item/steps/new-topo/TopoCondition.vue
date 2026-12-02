<script setup lang="ts">
  import { TopoCondition } from '#shared/api/rest/topo';
  import Select from '~/components/form-input/vee-validate/Select.vue';

  const values: [NonNullable<TopoCondition>, string][] = [
    [TopoCondition.asGoodAsNew, 'As good as new'],
    [TopoCondition.good, 'Good'],
    [TopoCondition.used, 'Used'],
    [TopoCondition.damaged, 'Damaged'],
    [TopoCondition.fallingApart, 'Falling apart'],
  ];
</script>
<template>
  <Select
    :default-option="TopoCondition.asGoodAsNew"
    :values="values"
    label="Topo condition *"
    name="topoCondition" />
</template>
