import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { Post } from '../models';
import { apiRequest } from './client';
import { replacePostInFeeds } from './post-cache';

export function useCreateComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ postId, content }: { postId: string; content: string }) =>
      apiRequest<Post>(`/posts/${encodeURIComponent(postId)}/comment`, {
        method: 'POST',
        body: { content },
      }),
    onSuccess: (post) => replacePostInFeeds(queryClient, post),
  });
}

