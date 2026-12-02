<script setup lang="ts">
  import { type Country, createCountry } from '#shared/api/rest/topo';
  import SearchableSelect from '~/components/form-input/SearchableSelect.vue';
  import Button from '~/components/shared/Button.vue';

  const props = defineProps<{
    readonly existingCountries: Country[];
  }>();

  const existingCountriesSet = computed<ReadonlySet<Country>>(
    () => new Set(props.existingCountries),
  );

  const selected = defineModel<ReadonlySet<Country>>({
    default: () => new Set<Country>(),
  });

  const filteredOptions = (searchTerm: string | undefined) =>
    props.existingCountries
      .filter((it) => !selected.value.has(it))
      .filter((it) => search(it, searchTerm));

  const newCountry = (searchTerm: string) => {
    try {
      const country = createCountry(searchTerm);
      if (existingCountriesSet.value.has(country)) return undefined;
      return country;
    } catch {
      return undefined;
    }
  };

  const addSelection = (value: Country) => {
    selected.value = selected.value.union(new Set([value]));
  };
  const removeSelection = (value: Country) => {
    selected.value = selected.value.difference(new Set([value]));
  };
</script>

<template>
  <div>
    <SearchableSelect
      label="Countries *"
      :options-provider="filteredOptions"
      placeholder=""
      :add-new-option="newCountry"
      @on-select="addSelection">
      <template #item="{ data }">
        <div class="flex flex-row justify-start w-full">
          <span
            class="badge badge-lg"
            :class="{
              'badge-primary': existingCountriesSet.has(data),
              'badge-neutral': !existingCountriesSet.has(data),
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
          'badge-primary': existingCountriesSet.has(it),
          'badge-neutral': !existingCountriesSet.has(it),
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
