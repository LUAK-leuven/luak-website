<script lang="ts" setup>
  import { object as yupObject, ref as yupRef, string as yupString } from 'yup';

  import TextField from '~/components/form-input/vee-validate/TextField.vue';
  import Button from '~/components/shared/Button.vue';
  import { isSessionGoneError } from '~/utils/isSessionGoneError';
  import { yup_password } from '~/utils/yup';

  const user = useSupabaseUser();
  const supabase = useSupabaseClient();
  const { show: showToast } = useToast();
  const sessionExpiredHandler = useSessionExpiredHandler();

  const isChangedSuccessfull = ref(false);

  const { handleSubmit, isSubmitting } = useForm({
    validationSchema: toTypedSchema(
      yupObject({
        password: yup_password.required(),
        password2: yup_password
          .required()
          .oneOf([yupRef('password')], 'Password does not match')
          .label('password'),
        email: yupString(),
      }),
    ),
    initialValues: { email: user.value?.email },
  });
  const onSubmit = handleSubmit(async (submitted) => {
    const { error } = await supabase.auth.updateUser({
      password: submitted.password,
    });
    if (error && isSessionGoneError(error)) {
      await sessionExpiredHandler.handle();
      return;
    }
    if (error) {
      showToast('error', error.message);
    } else {
      isChangedSuccessfull.value = true;
      showToast('success', 'Password changed successfully.');
    }
  });
</script>
<template>
  <form @submit="onSubmit">
    <h2>🔐 Change Password:</h2>
    <!-- Add a hidden email for accessibility, this way autocomplete knows for which accout the pwd is -->
    <TextField class="hidden" name="email" autocomplete="email" disabled />
    <TextField
      label="New password"
      name="password"
      placeholder="*******"
      type="password"
      autocomplete="new-password"
      data-testId="new-password" />
    <TextField
      label="Confirm password"
      name="password2"
      placeholder="*******"
      type="password"
      autocomplete="new-password"
      data-testId="confirm-password" />
    <div class="flex justify-end">
      <Button
        class="btn btn-primary mt-2"
        :class="{ 'btn-disabled': isChangedSuccessfull }"
        data-testId="change-password-button">
        <span v-if="isSubmitting" class="loading loading-spinner">loading</span>
        <span
          v-else-if="isChangedSuccessfull"
          class="material-symbols-outlined">
          check
        </span>
        <span v-else>Change Password</span>
      </Button>
    </div>
  </form>
</template>
