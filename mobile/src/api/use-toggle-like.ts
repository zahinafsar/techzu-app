import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { Post } from '../models';
import { apiRequest } from './client';
import { replacePostInFeeds } from './post-cache';

export function useToggleLike() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (postId: string) =>
      apiRequest<Post>(`/posts/${encodeURIComponent(postId)}/like`, { method: 'POST' }),
    onSuccess: (post) => replacePostInFeeds(queryClient, post),
  });
}

