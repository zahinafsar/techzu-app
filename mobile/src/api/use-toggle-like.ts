import { type InfiniteData, useMutation, useQueryClient } from '@tanstack/react-query';

import type { Post } from '../models';
import { apiRequest } from './client';
import { replacePostInFeeds, togglePostLikeInFeeds } from './post-cache';
import { postKeys } from './query-keys';
import type { PostsPage } from './types';

export function useToggleLike() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (postId: string) =>
      apiRequest<Post>(`/posts/${encodeURIComponent(postId)}/like`, { method: 'POST' }),
    onMutate: async (postId) => {
      await queryClient.cancelQueries({ queryKey: postKeys.all });

      const feeds = queryClient.getQueriesData<InfiniteData<PostsPage>>({
        queryKey: postKeys.all,
      });

      togglePostLikeInFeeds(queryClient, postId);

      return { feeds };
    },
    onError: (_error, _postId, context) => {
      if (!context) {
        return;
      }

      for (const [queryKey, data] of context.feeds) {
        queryClient.setQueryData(queryKey, data);
      }
    },
    onSuccess: (post) => replacePostInFeeds(queryClient, post),
  });
}
