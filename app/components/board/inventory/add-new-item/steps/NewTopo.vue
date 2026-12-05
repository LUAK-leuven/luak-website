<script setup lang="ts">
  import dayjs from 'dayjs';
  import * as yup from 'yup';

  import {
    createAuthor,
    createClimbingType,
    createCountry,
    createDetails,
    createLanguage,
    createPlaceInLibrary,
    createTag,
    createTitle,
    createYearPublished,
    TopoCondition,
  } from '#shared/api/rest/topo';
  import { DuplicateRentalItemNameException } from '#shared/domain/topo/repository';
  import Layout from '~/components/board/inventory/add-new-item/Layout.vue';
  import SelectCountry from '~/components/board/inventory/add-new-item/steps/new-topo/SelectCountry.vue';
  import TopoConditionField from '~/components/board/inventory/add-new-item/steps/new-topo/TopoCondition.vue';
  import VeeValidateArrayInput from '~/components/board/inventory/add-new-item/VeeValidateArrayInput.vue';
  import NumberField from '~/components/form-input/vee-validate/NumberField.vue';
  import Select from '~/components/form-input/vee-validate/Select.vue';
  import TextArea from '~/components/form-input/vee-validate/TextArea.vue';
  import TextField from '~/components/form-input/vee-validate/TextField.vue';
  import Button from '~/components/shared/Button.vue';
  import { useTopoService } from '~/composables/useTopoService';
  import { type Step, steps } from '~/utils/board/inventory/add-new-item/Step';
  import { nonEmptyString } from '~/utils/yup';

  const emit = defineEmits<{
    updateStep: [Step];
  }>();

  const topoService = useTopoService();
  const distinctTopoLibraryValues =
    await topoService.getDistinctTopoLibraryValues();

  const newTopoSchema = yup.object({
    title: nonEmptyString('Title'),
    authors: yup.array().of(nonEmptyString('Author')).required(),
    countries: yup
      .array()
      .of(nonEmptyString('Country'))
      .min(1, 'At least one country is required')
      .required(),
    yearPublished: yup
      .number()
      .integer()
      .min(0, 'Year must be a positive number')
      .max(dayjs().year(), 'Year cannot be in the future')
      .required('Year is required'),
    topoCondition: nonEmptyString('Condition').oneOf(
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
    details: yup.string(),
    languages: yup
      .array()
      .of(nonEmptyString('Language'))
      .min(1, 'At least one language is required')
      .required(),
  });

  const { handleSubmit } = useForm({
    validationSchema: toTypedSchema(newTopoSchema),
  });

  const { show: showToast } = useToast();

  const onSubmit = handleSubmit(
    async (values) => {
      const trimmedDetails = values.details?.trim() ?? '';
      const details =
        trimmedDetails === '' ? undefined : createDetails(trimmedDetails);

      try {
        const { topoId } = await topoService.saveNewTopo({
          title: createTitle(values.title),
          placeInLibrary: createPlaceInLibrary(values.placeInLibrary),
          authors: values.authors.map(createAuthor),
          countries: values.countries.map(createCountry),
          yearPublished: createYearPublished(values.yearPublished),
          condition: values.topoCondition,
          typesOfClimbing: values.typesOfClimbing.map(createClimbingType),
          tags: values.tags.map(createTag),
          details,
          languages: values.languages.map(createLanguage),
        });

        showToast('success', 'New topo saved successfully');

        await navigateTo({ name: 'topos-id', params: { id: topoId } });
      } catch (error) {
        console.error('Error saving new topo:', error);
        if (error instanceof DuplicateRentalItemNameException)
          showToast(
            'error',
            "A topo with this title and publication year already exists. Use the 'existing topo' flow to add a new copy instead.",
          );
        else showToast('error', 'Error saving new topo.');
      }
    },
    (errors) => {
      console.log('validation errors:', errors);
    },
  );
</script>
<template>
  <Layout
    :progress="steps.NewTopo.progress"
    :previous="steps.NewTopo.previous"
    @update-step="emit('updateStep', $event)">
    <form
      id="new-topo-form"
      class="w-full"
      data-testId="new-topo-form"
      @submit="onSubmit">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2 mb-3">
        <TextField
          label="Title *"
          name="title"
          placeholder="Grimper a Beez"
          data-testId="title" />
        <NumberField
          label="Publication year *"
          placeholder=""
          name="yearPublished"
          data-testId="year-published" />

        <VeeValidateArrayInput
          name="authors"
          :existing-values="[]"
          label="Authors"
          :create-value="createAuthor"
          data-testId="authors" />
        <SelectCountry
          :existing-countries="distinctTopoLibraryValues.countries"
          data-testId="countries" />

        <TopoConditionField data-testId="topo-condition" />
        <VeeValidateArrayInput
          name="typesOfClimbing"
          :existing-values="distinctTopoLibraryValues.typesOfClimbing"
          label="Types of climbing *"
          :create-value="createClimbingType"
          data-testId="typesOfClimbing" />

        <VeeValidateArrayInput
          name="tags"
          :existing-values="[]"
          label="Tags"
          :create-value="createTag"
          data-testId="tags" />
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
          name="placeInLibrary"
          data-testId="place-in-library" />

        <TextArea
          label="Details"
          name="details"
          placeholder="Enter details here"
          data-testId="details" />

        <VeeValidateArrayInput
          name="languages"
          :existing-values="distinctTopoLibraryValues.languages"
          label="Languages *"
          :create-value="createLanguage"
          data-testId="languages" />
      </div>
    </form>

    <template #next>
      <Button class="btn btn-primary" type="submit" form="new-topo-form">
        Submit
      </Button>
    </template>
  </Layout>
</template>
