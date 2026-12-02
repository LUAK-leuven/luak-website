<script setup lang="ts" generic="T extends string">
  import SearchableSelect from '~/components/form-input/SearchableSelect.vue';
  import Button from '~/components/shared/Button.vue';

  const props = defineProps<{
    readonly label: string;
    readonly existingValues: T[];
    readonly createValue: (text: string) => T;
    readonly errorMessage?: string | undefined;
  }>();

  const existingValuesSet = computed<ReadonlySet<T>>(
    () => new Set(props.existingValues),
  );

  const selected = defineModel<ReadonlySet<T>>({
    default: () => new Set<T>(),
  });

  const filteredOptions = (searchTerm: string | undefined) =>
    props.existingValues
      .filter((it) => !selected.value.has(it))
      .filter((it) => search(it, searchTerm));

  const newValue = (searchTerm: string) => {
    try {
      const value = props.createValue(searchTerm);
      if (existingValuesSet.value.has(value)) return undefined;
      return value;
    } catch {
      return undefined;
    }
  };

  const addSelection = (value: T) => {
    selected.value = selected.value.union(new Set([value]));
  };
  const removeSelection = (value: T) => {
    selected.value = selected.value.difference(new Set([value]));
  };
</script>

<template>
  <div>
    <SearchableSelect
      :label="label"
      :options-provider="filteredOptions"
      placeholder=""
      :add-new-option="newValue"
      :error-message="errorMessage"
      @on-select="addSelection">
      <template #item="{ data }">
        <div class="flex flex-row justify-start w-full">
          <span
            class="badge badge-lg"
            :class="{
              'badge-primary': existingValuesSet.has(data),
              'badge-neutral': !existingValuesSet.has(data),
            }">
            {{ data }}
          </span>
        </div>
      </template>
    </SearchableSelect>
    <div class="flex flex-row flex-wrap gap-x-1 gap-y-1">
      <span
        v-for="it of selected"
        :key="it"
        class="badge badge-lg border border-neutral"
        :class="{
          'badge-primary': existingValuesSet.has(it),
          'badge-neutral': !existingValuesSet.has(it),
        }"
        :data-testId="`country.${it}`">
        {{ it }}
        <Button class="btn btn-ghost btn-xs" @click="() => removeSelection(it)">
          ❌
        </Button>
      </span>
    </div>
  </div>
</template>
