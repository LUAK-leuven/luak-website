<script setup lang="ts">
  import BoolField from '~/components/form-input/vee-validate/BoolField.vue';
  import createMembershipSchema from '~/components/profile/overview/membership/BuyMembership/createMembershipSchema';
  import KbfSelect from '~/components/profile/overview/membership/BuyMembership/KbfSelect.vue';
  import StudentSelect from '~/components/profile/overview/membership/BuyMembership/StudentSelect.vue';
  import Button from '~/components/shared/Button.vue';
  import Modal from '~/components/shared/Modal.vue';
  import { useUserService } from '~/composables/services/useUserService';
  import { Membership } from '~/model/Membership';

  const { handleSubmit, isSubmitting } = useForm({
    validationSchema: toTypedSchema(createMembershipSchema),
    initialValues: { sportscard: false, houserules: false },
  });
  const membership = Membership.createNewMembership();
  const user = useSupabaseUser();
  const env = useRuntimeConfig().public;

  const showBuyMembershipModal = ref<boolean>(false);

  const userService = useUserService();

  const membershipInfo = await userService.getMembershipInfo({
    authRequired: true,
  });

  const buyMembership = handleSubmit(async (submitted) => {
    const membershipId = await userService.saveMembership({
      luakYear: membership.membershipYear,
      kbfUiaaMember: submitted.kbf_uiaa_member,
      sportscard: submitted.sportscard,
      student: submitted.student,
    });

    const payment_base_url =
      price.value === 15
        ? env.paymentLinkMembershipDiscount
        : env.paymentLinkMembership;

    const email = user.value?.email?.replace('@', '%40');
    const payment_url = `${payment_base_url}?client_reference_id=${membershipId}&prefilled_email=${email!}`;

    return navigateTo(payment_url, { external: true });
  });
  const values = useFormValues();
  const price = computed(() => {
    if (
      values.value.kbf_uiaa_member === 'kbf_luak' ||
      membershipInfo.value.isFirstTimeMember()
    )
      return 15;
    else return 20;
  });
</script>

<template>
  <Button
    class="btn"
    data-testId="buyMembershipButton"
    @click="showBuyMembershipModal = true">
    Buy a membership
  </Button>

  <!-- --------------------------------------------- -->

  <Modal v-model:open="showBuyMembershipModal" class="text-black">
    <Button
      class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
      @click="showBuyMembershipModal = false">
      ✕
    </Button>
    <h2 class="mb-4">
      Buy a membership for {{ membership.membershipYear }}-{{
        membership.membershipYear + 1
      }}
      <br />
    </h2>
    <KbfSelect />
    <StudentSelect />
    <BoolField name="sportscard" data-testId="sportscard">
      Do you have a sportscard?
    </BoolField>
    <BoolField name="houserules" data-testId="houserules">
      Do you agree to the
      <NuxtLink
        class="text-primary underline"
        :to="{
          name: 'info-slug',
          params: { slug: ['rules_and_regulations'] },
        }">
        house rules
      </NuxtLink>
      ?
      <span class="italic text-error">(required)</span>
    </BoolField>

    <div class="flex w-full justify-end">
      <div v-if="membershipInfo.isFirstTimeMember()" class="stat w-fit">
        <div class="stat-title">First time member discount</div>
        <div class="stat-value text-primary flex gap-2 justify-self-end">
          <div class="line-through text-red-500 text-2xl self-end">20 €</div>
          <div data-testId="price">{{ price }} €</div>
        </div>
      </div>
      <div v-else class="stat w-fit">
        <div class="stat-title">Total price</div>
        <div class="stat-value text-primary" data-testId="price">
          {{ price }} €
        </div>
      </div>
    </div>

    <div class="modal-action">
      <Button class="btn" @click="showBuyMembershipModal = false">Close</Button>
      <Button
        class="btn btn-primary"
        data-testId="buy-membership-button"
        @click="buyMembership">
        <span v-if="isSubmitting" class="loading loading-spinner">
          loading
        </span>
        <span v-else>buy membership</span>
      </Button>
    </div>
  </Modal>
</template>
