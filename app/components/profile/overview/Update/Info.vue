<script lang="ts" setup>
  import {
    bool as yupBool,
    object as yupObject,
    string as yupString,
  } from 'yup';

  import BoolField from '~/components/form-input/vee-validate/BoolField.vue';
  import TextField from '~/components/form-input/vee-validate/TextField.vue';
  import Button from '~/components/shared/Button.vue';
  import { useUserService } from '~/composables/services/useUserService';
  import { yup_phone } from '~/utils/yup';

  const supabase = useSupabaseClient();
  const user = useSupabaseUser();
  const userService = useUserService();
  const { handle: handleSessionExpired } = useSessionExpiredHandler();

  const userData = await userService.getUserInfo();

  const formSchema = yupObject({
    firstName: yupString().label('First name'),
    lastName: yupString().label('Last name'),
    newsletter: yupBool(),
    whatsapp: yupBool(),
    phoneNumber: yup_phone,
  });
  const isChangedSuccessful = ref(false);

  const { handleSubmit, isSubmitting, setFieldError, meta } = useForm({
    validationSchema: toTypedSchema(formSchema),
    initialValues: userData.value,
  });
  const onSubmit = handleSubmit(async (submitted) => {
    if (!user.value) {
      await handleSessionExpired();
      return;
    }
    const { error } = await supabase
      .from('Users')
      // @ts-expect-error again typescript's exact optional check being to strict for external libraries
      .update({
        first_name: submitted.firstName,
        last_name: submitted.lastName,
        has_newsletter: submitted.newsletter,
        has_whatsapp: submitted.whatsapp,
        phone_number: submitted.phoneNumber,
      })
      .eq('id', user.value.sub);
    if (error) {
      setFieldError('newsletter', error.message);
    } else {
      isChangedSuccessful.value = true;
    }
  });
</script>
<template>
  <form @submit="onSubmit">
    <h2>👩 Update Info:</h2>
    <div class="flex flex-row justify-stretch">
      <TextField
        class="mr-1"
        label="First name"
        name="firstName"
        placeholder="Alex"
        autocomplete="given-name"
        data-testId="firstName" />
      <TextField
        class="ml-1"
        label="Last name"
        name="lastName"
        placeholder="Megos"
        autocomplete="family-name"
        data-testId="lastName" />
    </div>
    <TextField
      label="Phone Number (for WhatsApp)"
      name="phoneNumber"
      placeholder="+32468123123"
      type="tel"
      autocomplete="tel"
      data-testId="phoneNumber" />
    <BoolField name="whatsapp" data-testId="whatsApp">
      Can we contact you via whatsapp?
    </BoolField>
    <BoolField name="newsletter" data-testId="newsletter">
      Subscribe to monthly newsletter?
    </BoolField>
    <div class="flex justify-end">
      <Button
        class="btn btn-primary mt-2"
        :class="{ 'btn-disabled': isChangedSuccessful || !meta.dirty }"
        data-testId="changeInfo">
        <span v-if="isSubmitting" class="loading loading-spinner">loading</span>
        <span v-else-if="isChangedSuccessful" class="material-symbols-outlined">
          check
        </span>
        <span v-else>Change Info</span>
      </Button>
    </div>
  </form>
</template>
