<script setup lang="ts">
  import dayjs from 'dayjs';
  import * as yup from 'yup';

  import { TopoCondition } from '#shared/api/rest/topo';
  import NumberField from '~/components/form-input/vee-validate/NumberField.vue';
  import TextField from '~/components/form-input/vee-validate/TextField.vue';
  import type { Step } from '~/utils/board/inventory/add-new-item/Step';
  import { nonEmptyString } from '~/utils/yup';

  const step = defineModel<Step>('step', { required: true });

  // rentalItemId: rentalItemIdSchema,
  // title: titleSchema,
  // authors: authorSchema.array(),
  // countries: countrySchema.array(),
  // yearPublished: yearPublishedSchema.or(zodUndefined()),
  // condition: topoConditionSchema.nonoptional(),
  // typesOfClimbing: climbingTypeSchema.array().nonempty(),
  // tags: tagSchema.array(),
  // placeInLibrary: placeInLibrarySchema,
  // details: detailsSchema.or(zodUndefined()),
  // languages: languageSchema.array().nonempty(),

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

  type NewTopo = yup.InferType<typeof newTopoSchema>;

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
    </div>
  </Form>
</template>
