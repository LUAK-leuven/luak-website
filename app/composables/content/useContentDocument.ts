import type { PageCollections } from '@nuxt/content';

import { useRequiredAsyncData } from '~/composables/services/useRequiredAsyncData';

export type ContentDocumentCollection = keyof PageCollections;

export type ContentDocument = PageCollections[ContentDocumentCollection];

export type PictureDocument = Extract<ContentDocument, { image: string }>;

export async function useContentDocument<C extends ContentDocumentCollection>(
  collection: C,
) {
  const route = useRoute();

  const collectionNotFoundException = new Error(
    `No document found for collection ${collection}`,
  );

  const data = await useRequiredAsyncData(
    route.path,
    // @ts-expect-error again typescript's exact optional check being to strict
    async () => {
      const data = await queryCollection(collection).path(route.path).first();
      if (data === null) throw collectionNotFoundException;
      return data;
    },
    {
      error: (cause) => {
        if (cause === collectionNotFoundException)
          return { status: 404, message: 'Page Not Found' };
        else return {};
      },
      watch: [route],
    },
  );

  return data;
}
