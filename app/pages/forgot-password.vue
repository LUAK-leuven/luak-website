<script setup lang="ts">
  import { object as yupObject, string as yupString } from 'yup';

  import TextField from '~/components/form-input/vee-validate/TextField.vue';
  import LuakButton from '~/components/shared/Button.vue';

  definePageMeta({ middleware: 'unauthenticated' });

  const supabase = useSupabaseClient();
  const url = useRequestURL();

  const formSchema = yupObject({
    email: yupString().required().email(),
  });
  const { handleSubmit, isSubmitting, setFieldError } = useForm({
    validationSchema: toTypedSchema(formSchema),
  });

  const isSentSuccessfully = ref(false);

  const onSubmit = handleSubmit(async (submitted) => {
    const { error } = await supabase.auth.resetPasswordForEmail(
      submitted.email,
      { redirectTo: `${url.origin}/reset-password` },
    );
    if (error) {
      console.error(error);
      setFieldError('email', error.message);
    } else isSentSuccessfully.value = true;
  });
</script>
<template>
  <div class="relative flex flex-wrap justify-center z-2 bg-base-300">
    <div
      class="bg-base-100 shadow-md rounded w-10/12 lg:w-8/12 xl:w-1/3 mb-28 z-10 mt-8 p-5 sm:p-20">
      <form @submit="onSubmit">
        <NuxtLink
          class="btn btn-circle btn-sm btn-outline"
          :to="{ name: 'login' }">
          <span class="material-symbols-outlined"> arrow_back</span>
        </NuxtLink>
        <h2>❓ Forgot password:</h2>
        <TextField
          label="Email"
          name="email"
          placeholder="youremail@example.com"
          type="email"
          autocomplete="email"
          data-testId="emailInput" />
        <div class="flex justify-end">
          <LuakButton
            class="btn btn-primary mt-2"
            :class="{ 'btn-disabled': isSentSuccessfully }"
            data-testId="submitButton">
            <span v-if="isSubmitting" class="loading loading-spinner">
              loading
            </span>
            <span
              v-else-if="isSentSuccessfully"
              class="material-symbols-outlined">
              check
            </span>
            <span v-else>Sent reset link</span>
          </LuakButton>
        </div>
      </form>
    </div>
  </div>
</template>
