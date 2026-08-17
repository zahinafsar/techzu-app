import type { InfiniteData, QueryClient } from '@tanstack/react-query';

import type { Post } from '../models';
import { postKeys } from './query-keys';
import type { PostsPage } from './types';

export function prependPostToFeeds(queryClient: QueryClient, post: Post) {
  const feeds = queryClient.getQueriesData<InfiniteData<PostsPage>>({ queryKey: postKeys.all });

  for (const [queryKey, data] of feeds) {
    if (!data) {
      continue;
    }

    const filter = queryKey[1];
    const username =
      typeof filter === 'object' &&
      filter !== null &&
      'username' in filter &&
      typeof filter.username === 'string'
        ? filter.username.trim().toLowerCase()
        : '';

    if (username && !post.author.username.toLowerCase().includes(username)) {
      continue;
    }

    const firstPage = data.pages[0];

    if (!firstPage) {
      continue;
    }

    queryClient.setQueryData<InfiniteData<PostsPage>>(queryKey, {
      ...data,
      pages: [
        {
          ...firstPage,
          items: [post, ...firstPage.items.filter((item) => item.id !== post.id)],
        },
        ...data.pages.slice(1),
      ],
    });
  }
}

export function replacePostInFeeds(queryClient: QueryClient, post: Post) {
  queryClient.setQueriesData<InfiniteData<PostsPage>>(
    { queryKey: postKeys.all },
    (data) =>
      data
        ? {
            ...data,
            pages: data.pages.map((page) => ({
              ...page,
              items: page.items.map((item) => (item.id === post.id ? post : item)),
            })),
          }
        : data,
  );
}

export function togglePostLikeInFeeds(queryClient: QueryClient, postId: string) {
  let updatedPost: Post | undefined;

  queryClient.setQueriesData<InfiniteData<PostsPage>>(
    { queryKey: postKeys.all },
    (data) =>
      data
        ? {
            ...data,
            pages: data.pages.map((page) => ({
              ...page,
              items: page.items.map((post) => {
                if (post.id !== postId) {
                  return post;
                }

                updatedPost = {
                  ...post,
                  likedByMe: !post.likedByMe,
                  likeCount: Math.max(0, post.likeCount + (post.likedByMe ? -1 : 1)),
                };

                return updatedPost;
              }),
            })),
          }
        : data,
  );

  return updatedPost;
}
