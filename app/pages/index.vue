<script setup lang="ts">
  import { useUserService } from '~/composables/services/useUserService';
  import { getCurrentMembershipYear } from '~/model/Membership';

  definePageMeta({
    layout: 'picture',
  });
  const NR_OF_ARTICLES = 3;
  const { data } = await useAsyncData(() =>
    queryCollection('news').order('date', 'DESC').limit(NR_OF_ARTICLES).all(),
  );

  const user = await useUserService().getMembershipInfo({
    authRequired: false,
  });

  const activeMembership = computed(() => user.value.getActiveMembership());
  const currentMembershipYear = getCurrentMembershipYear();
</script>

<template>
  <div
    class="hero min-h-[80vh] z-10"
    style="background-image: url(/kandersteg.jpg); background-size: cover">
    <div class="hero-overlay bg-opacity-60" />
    <div class="hero-content text-left text-neutral-content my-20">
      <div class="max-w-md">
        <NuxtImg
          src="/luak-logo-white.png"
          :placeholder="[448, 221]"
          data-testId="luak-logo" />
        <p class="mb-5 text-lg">
          Leuvense Universitaire Alpinisten Klub ⛰️ Alpine club in leuven for
          outdoors lovers from beginners to more seasoned climbers 🧗
        </p>
        <div class="flex flex-row flex-wrap justify-center">
          <NuxtLink class="btn btn-primary m-2" :to="{ name: 'activities' }">
            Check our activities
          </NuxtLink>
          <NuxtLink
            v-if="
              (activeMembership === undefined && user.wasMemberLastYear()) ||
              (activeMembership !== undefined &&
                activeMembership.membershipYear !== currentMembershipYear)
            "
            class="btn m-2 text-white bg-orange-400 border-orange-400 hover:bg-orange-600 hover:border-orange-600"
            :to="{ name: 'profile-overview' }">
            Renew membership
          </NuxtLink>
          <NuxtLink
            v-else-if="activeMembership === undefined"
            class="btn btn-outline m-2 text-white"
            :to="{ name: 'pages-slug', params: { slug: ['become-a-member'] } }">
            Become a member
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
  <div class="relative flex flex-wrap justify-center z-2 bg-base-300">
    <PageCard class="mt-[-5em]">
      <NuxtLink :to="{ name: 'news' }">
        <h1 class="w-full text-center text-6xl mt-10 mb-5">News</h1>
      </NuxtLink>
      <NewsItem
        v-for="(newsItem, index) in data"
        :key="newsItem.path"
        v-bind="{ data: newsItem, reversed: !!((index + 1) % 2) }" />
      <div class="flex flex-row justify-center mb-2">
        <NuxtLink class="btn btn-primary btn-outline" :to="{ name: 'news' }">
          See all news posts
        </NuxtLink>
      </div>
    </PageCard>
    <PageCard class="mt-5">
      <NuxtLink :to="{ name: 'activities' }">
        <h1 class="w-full text-center text-6xl my-10">Activities</h1>
      </NuxtLink>
      <GoogleCalendar />
    </PageCard>
  </div>
</template>
