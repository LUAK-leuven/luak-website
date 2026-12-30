import type { PageCollections } from '@nuxt/content';

export type ContentDocumentCollection = keyof PageCollections;

export type ContentDocument = PageCollections[ContentDocumentCollection];

/** A document that carries a picture, such as a news item or a story. */
export type PictureDocument = Extract<ContentDocument, { image: string }>;

export async function useContentDocument<C extends ContentDocumentCollection>(
  collection: C,
) {
  const route = useRoute();

  const data = await useRequiredAsyncData(
    route.path,
    // @ts-expect-error again typescript's exact optional check being to strict
    async () => {
      const data = await queryCollection(collection).path(route.path).first();
      if (data === null)
        throw new Error(`Failed to query collection ${collection}`);
      return data;
    },
    {
      error: () => ({ status: 404, message: 'Page Not Found' }),
      watch: [route],
    },
  );

  return data;
}
