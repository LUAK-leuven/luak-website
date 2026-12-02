<script setup lang="ts">
  import dayjs from 'dayjs';
  import * as yup from 'yup';

  import {
    createAuthor,
    createClimbingType,
    createLanguage,
    createPlaceInLibrary,
    createTag,
    TopoCondition,
  } from '#shared/api/rest/topo';
  import ArrayInput from '~/components/board/inventory/add-new-item/ArrayInput.vue';
  import SelectCountry from '~/components/board/inventory/add-new-item/steps/new-topo/SelectCountry.vue';
  import TopoConditionField from '~/components/board/inventory/add-new-item/steps/new-topo/TopoCondition.vue';
  import NumberField from '~/components/form-input/vee-validate/NumberField.vue';
  import Select from '~/components/form-input/vee-validate/Select.vue';
  import TextArea from '~/components/form-input/vee-validate/TextArea.vue';
  import TextField from '~/components/form-input/vee-validate/TextField.vue';
  import { useTopoService } from '~/composables/useTopoService';
  import type { Step } from '~/utils/board/inventory/add-new-item/Step';
  import { nonEmptyString } from '~/utils/yup';

  const step = defineModel<Step>('step', { required: true });

  const topoService = useTopoService();
  const distinctTopoLibraryValues =
    await topoService.getDistinctTopoLibraryValues();

  const newTopoSchema = yup.object({
    title: nonEmptyString('Title'),
    authors: yup.array().of(nonEmptyString('Author')).required(),
    countries: yup
      .array()
      .of(nonEmptyString('Country'))
      .length(1, 'At least one country is required')
      .required(),
    yearPublished: yup
      .number()
      .integer()
      .min(0, 'Year must be a positive number')
      .max(dayjs().year(), 'Year cannot be in the future')
      .required('Year is required'),
    condition: nonEmptyString('Condition').oneOf(
      Object.values(TopoCondition),
      'Condition must be one of the allowed values',
    ),
    typesOfClimbing: yup
      .array()
      .of(nonEmptyString('Climbing Type'))
      .min(1, 'At least one climbing type is required')
      .required(),
    tags: yup.array().of(nonEmptyString('Tag')).required(),
    placeInLibrary: nonEmptyString('Place in Library'),
    details: nonEmptyString('Details').optional(),
    languages: yup
      .array()
      .of(nonEmptyString('Language'))
      .min(1, 'At least one language is required')
      .required(),
  });

  const submit = () => {
    console.log('submit!');
  };
</script>
<template>
  <Form :validation-schema="newTopoSchema" @submit="submit">
    <div
      class="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2 mb-3 w-full max-w-[768px]">
      <TextField label="Title *" name="title" placeholder="Grimper a Beez" />
      <NumberField
        label="Publication year *"
        placeholder=""
        name="yearPublished" />

      <ArrayInput
        :existing-values="[]"
        label="Authors"
        :create-value="createAuthor" />
      <SelectCountry
        :existing-countries="distinctTopoLibraryValues.countries" />

      <TopoConditionField />
      <ArrayInput
        :existing-values="distinctTopoLibraryValues.typesOfClimbing"
        label="Types of climbing *"
        :create-value="createClimbingType" />

      <ArrayInput
        :existing-values="[]"
        label="Tags"
        :create-value="createTag" />
      <Select
        :default-option="undefined"
        :disabled-option="createPlaceInLibrary('Place in Library')"
        :values="
          distinctTopoLibraryValues.placesInLibrary.map((place) => [
            place,
            place,
          ])
        "
        label="Place in Library *"
        name="placeInLibrary" />

      <TextArea
        label="Details"
        name="details"
        placeholder="Enter details here" />

      <ArrayInput
        :existing-values="distinctTopoLibraryValues.languages"
        label="Languages *"
        :create-value="createLanguage" />
    </div>
  </Form>
</template>
