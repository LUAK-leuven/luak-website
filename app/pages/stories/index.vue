<script setup lang="ts">
  import MailTo from '~/components/shared/MailTo.vue';

  definePageMeta({ middleware: 'active-member-guard' });

  const NR_OF_STORIES = 20;
  const { data } = await useAsyncData(() =>
    queryCollection('stories').order('date', 'DESC').limit(NR_OF_STORIES).all(),
  );
</script>

<template>
  <FullPageCard title="LUAK Stories ⛰️">
    <p class="text-center">
      Want to write your own story? No problem simply mail your story to
      <MailTo
        class="link"
        email="luak.bestuur@gmail.com"
        subject="I would like to add a story to the LUAK website"
        body="Don't forget to also include a title, the author and a picture for the card and background ;)" />
      and we will put it on the website. Don't forget to also include some cool
      pictures 😉!
    </p>
    <hr />

    <NewsItem
      v-for="(newsItem, index) in data"
      :key="newsItem.path"
      v-bind="{ data: newsItem, reversed: !!((index + 1) % 2) }" />
  </FullPageCard>
</template>
