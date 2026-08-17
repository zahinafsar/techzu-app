import { useCallback } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { Post } from '../models';
import { apiRequest } from './client';
import { replacePostInFeeds, togglePostLikeInFeeds } from './post-cache';
import { postKeys } from './query-keys';

type SetLikeRequest = {
  postId: string;
  liked: boolean;
  revision: number;
};

const likeRequestDebounceMs = 500;
const likeRequestTimers = new Map<string, ReturnType<typeof setTimeout>>();
const likeRequestRevisions = new Map<string, number>();

export function useToggleLike() {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    scope: { id: 'post-like-sync' },
    mutationFn: ({ postId, liked }: SetLikeRequest) =>
      apiRequest<Post>(`/posts/${encodeURIComponent(postId)}/like`, {
        method: 'PUT',
        body: { liked },
      }),
    onSuccess: (post, request) => {
      if (likeRequestRevisions.get(post.id) === request.revision) {
        replacePostInFeeds(queryClient, post);
      }
    },
    onError: (_error, request) => {
      if (likeRequestRevisions.get(request.postId) === request.revision) {
        void queryClient.invalidateQueries({ queryKey: postKeys.all });
      }
    },
  });
  const sendRequest = mutation.mutate;

  const toggle = useCallback(
    (postId: string) => {
      void queryClient.cancelQueries({ queryKey: postKeys.all });

      const post = togglePostLikeInFeeds(queryClient, postId);

      if (!post) {
        return;
      }

      const revision = (likeRequestRevisions.get(postId) ?? 0) + 1;
      const request = { postId, liked: post.likedByMe, revision };
      const existingTimer = likeRequestTimers.get(postId);

      if (existingTimer) {
        clearTimeout(existingTimer);
      }

      likeRequestRevisions.set(postId, revision);
      likeRequestTimers.set(
        postId,
        setTimeout(() => {
          likeRequestTimers.delete(postId);
          sendRequest(request);
        }, likeRequestDebounceMs),
      );
    },
    [queryClient, sendRequest],
  );

  return { ...mutation, toggle };
}
