import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { Post } from '../models';
import { apiRequest } from './client';
import { prependPostToFeeds } from './post-cache';

export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content: string) =>
      apiRequest<Post>('/posts', {
        method: 'POST',
        body: { content },
      }),
    onSuccess: (post) => prependPostToFeeds(queryClient, post),
  });
}

