<script setup lang="ts" generic="T">
  import {
    autoUpdate,
    flip,
    offset,
    shift,
    useFloating,
  } from '@floating-ui/vue';

  import Button from '~/components/shared/Button.vue';

  const props = withDefaults(
    defineProps<{
      label?: string | undefined;
      optionsProvider: (searchTerm: string | undefined) => T[] | undefined;
      // eslint-disable-next-line @typescript-eslint/no-redundant-type-constituents
      addNewOption?: ((searchTerm: string) => T | undefined) | undefined;
      placeholder: string;
      // eslint-disable-next-line @typescript-eslint/no-redundant-type-constituents
      selectedItem?: T | undefined;
      errorMessage?: string | undefined;
      loadingMessage?: string;
      disable?: boolean;
    }>(),
    {
      label: undefined,
      loadingMessage: 'Loading',
      selectedItem: undefined,
      errorMessage: undefined,
      disable: false,
      addNewOption: undefined,
    },
  );

  const emit = defineEmits<{
    onSelect: [value: T];
  }>();

  const options = computed(() => props.optionsProvider(textValue.value));
  const newOption = computed(() => {
    // Something seems to be wrong with eslint
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    if (props.addNewOption === undefined || textValue.value == undefined)
      return undefined;
    else {
      try {
        return props.addNewOption(textValue.value);
      } catch {
        return undefined;
      }
    }
  });

  const textValue = ref<string>();
  const hidden = ref(true);
  const mouseOnSelection = ref(false);

  function onSelect(option: T) {
    hidden.value = true;
    emit('onSelect', option);
  }

  function onFocus() {
    textValue.value = '';
    hidden.value = false;
  }

  const reference = ref(null);
  const floating = ref(null);

  const { floatingStyles } = useFloating(reference, floating, {
    placement: 'bottom-start',
    middleware: [offset(8), flip(), shift()],
    whileElementsMounted: autoUpdate,
  });
</script>

<template>
  <div class="form-control w-full mb-2">
    <div v-if="label" class="label">
      <span class="label-text">{{ label }}</span>
    </div>
    <label
      ref="reference"
      class="input input-bordered flex w-full dropdown"
      :class="{ 'bg-gray-300': disable, 'input-error': errorMessage }"
      data-testId="searchable-select-input-field">
      <span v-if="hidden && selectedItem !== undefined" class="label w-max">
        <slot name="selected-item" :item="selectedItem">
          <slot name="item" :data="selectedItem" />
        </slot>
      </span>
      <SharedInputText
        v-model="textValue"
        :class="{
          'w-0': hidden && selectedItem !== undefined,
        }"
        :tabindex="0"
        type="text"
        :placeholder="placeholder"
        :disabled="disable"
        @focus="onFocus()"
        @blur="if (!mouseOnSelection) hidden = true;" />

      <Teleport to="body">
        <ul
          ref="floating"
          class="dropdown-content menu w-fit max-h-52 overflow-scroll rounded-box bg-base-100 shadow-md gap-y-1 top-12 z-10 flex-nowrap border-8 p-0 border-base-100 fixed"
          :class="hidden ? 'hidden' : ''"
          :style="floatingStyles"
          tabindex="0"
          :data-testId="`searchable-select-options-${placeholder}`"
          @mouseenter="mouseOnSelection = true"
          @mouseleave="mouseOnSelection = false">
          <li v-if="options === undefined">
            <p>{{ loadingMessage }} <span class="loading loading-dots" /></p>
          </li>
          <template v-else>
            <li
              v-for="(option, idx) in options"
              :key="idx"
              class="hover:opacity-60">
              <Button
                class="grid-cols-1 p-0"
                type="button"
                @click="onSelect(option)">
                <slot name="item" :data="option" />
              </Button>
            </li>
            <li v-if="newOption">
              <Button
                class="grid-cols-1 p-0"
                type="button"
                @click="onSelect(newOption)">
                <slot name="item" :data="newOption" />
              </Button>
            </li>
            <li v-else-if="options.length === 0">
              <p class="m-0">No results found</p>
            </li>
          </template>
        </ul>
      </Teleport>
    </label>
    <p v-if="errorMessage" class="m-0 text-error">{{ errorMessage }}</p>
  </div>
</template>
