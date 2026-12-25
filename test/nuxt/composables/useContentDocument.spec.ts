import { mockNuxtImport } from '@nuxt/test-utils/runtime';
import { beforeEach, expect, test, vi } from 'vitest';

import { useContentDocument } from '~/composables/content/useContentDocument';

const { route, firstMock, pathMock, queryCollectionMock } = vi.hoisted(() => {
  const firstMock = vi.fn();
  const pathMock = vi.fn(() => ({ first: firstMock }));
  return {
    route: { path: '/news/some-article' },
    firstMock,
    pathMock,
    queryCollectionMock: vi.fn(() => ({ path: pathMock })),
  };
});

mockNuxtImport('useRoute', () => () => route);
mockNuxtImport('queryCollection', () => queryCollectionMock);

beforeEach(() => {
  vi.clearAllMocks();
});

test('useContentDocument loads the document of the current route from the collection', async () => {
  const doc = { title: 'Bouldering day' };
  firstMock.mockResolvedValue(doc);

  const news = await useContentDocument('news');

  expect(queryCollectionMock).toHaveBeenCalledWith('news');
  expect(pathMock).toHaveBeenCalledWith('/news/some-article');
  expect(news.value).toEqual(doc);
});

test('useContentDocument answers with a 404 when no document matches the route', async () => {
  route.path = '/stories/missing-story';
  firstMock.mockResolvedValue(null);

  const stories = await useContentDocument('stories');

  expect(() => stories.value).toThrow(
    expect.objectContaining({
      message: 'Page Not Found',
      statusCode: 404,
    }),
  );

  expect(queryCollectionMock).toHaveBeenCalledWith('stories');
  expect(pathMock).toHaveBeenCalledWith('/stories/missing-story');
});

test('useContentDocument surfaces a failed load instead of answering with a 404', async () => {
  route.path = '/news/broken-article';
  const contentQueryError = new Error('Content query failed');
  firstMock.mockRejectedValue(contentQueryError);

  const news = await useContentDocument('news');

  expect(() => news.value).toThrow(
    expect.objectContaining({
      statusCode: 500,
      cause: contentQueryError,
    }),
  );
});
