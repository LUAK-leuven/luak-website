<script setup lang="ts">
  import { object as yupObject, ref as yupRef, string as yupString } from 'yup';

  import TextField from '~/components/form-input/vee-validate/TextField.vue';
  import LoadingButton from '~/components/shared/LoadingButton.vue';
  import Modal from '~/components/shared/Modal.vue';
  import { useToast } from '~/composables/useToast';

  const supabase = useSupabaseClient();
  const route = useRoute();
  const user = useSupabaseUser();
  const { show: showPopup } = useToast();

  const authError = ref<{ error: string; description: string }>();
  const showErrorModal = computed<boolean>(() => !!authError.value);

  const formSchema = yupObject({
    pwd1: yup_password.required().label('password'),
    pwd2: yup_password
      .required()
      .oneOf([yupRef('pwd1')], 'Password does not match')
      .label('password'),
    email: yupString(),
  });

  const { handleSubmit, setValues } = useForm({
    validationSchema: toTypedSchema(formSchema, { abortEarly: false }),
    initialValues: { pwd1: '', pwd2: '' },
  });

  const onSubmit = async () => {
    await handleSubmit(async (submitted) => {
      const { data, error } = await supabase.auth.updateUser({
        password: submitted.pwd1,
      });
      if (data.user) {
        showPopup('success', 'Password updated successfully.');
        return navigateTo({
          path: '/profile/overview',
        });
      }
      if (error) {
        showPopup('error', `There was an error updating your password!`);
        console.error(error.message);
      }
    })();
  };

  onMounted(() => {
    const error = route.query.error;
    if (typeof error === 'string' && error) {
      const description = route.query.error_description;
      authError.value = {
        error,
        description: typeof description === 'string' ? description : '',
      };
    } else if (!route.query.code) {
      authError.value = {
        error: 'Redirect link is invalid',
        description: '',
      };
    } else {
      setValues({ email: user.value?.email });
    }
  });
</script>

<template>
  <div class="relative flex justify-center bg-base-300">
    <div
      class="bg-base-100 shadow-md rounded-lg w-10/12 lg:w-8/12 xl:w-1/3 max-w-[400px] mb-28 z-10 mt-8 p-10">
      <form @submit.prevent>
        <h2>Reset password for {{ user?.email ?? '' }}</h2>
        <TextField class="hidden" name="email" autocomplete="email" />
        <TextField
          label="Enter your new password:"
          name="pwd1"
          placeholder="******"
          type="password"
          autocomplete="new-password"
          data-testId="new-password" />
        <TextField
          label="Confirm your password:"
          name="pwd2"
          placeholder="******"
          type="password"
          autocomplete="new-password"
          data-testId="confirm-password" />
        <div class="flex justify-end">
          <LoadingButton
            text="Submit"
            :click-handler="onSubmit"
            data-testId="submitButton" />
        </div>
      </form>
    </div>

    <Modal :open="showErrorModal" :backdrop="false" data-testId="errorDialog">
      <h2>Error: {{ authError?.error }}</h2>
      <p>{{ authError?.description }}</p>
      <div class="flex flex-row justify-end">
        <NuxtLink class="btn btn-primary" :to="{ name: 'index' }">
          OK
        </NuxtLink>
      </div>
    </Modal>
  </div>
</template>
