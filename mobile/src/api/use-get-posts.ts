import { useInfiniteQuery } from '@tanstack/react-query';

import { apiRequest } from './client';
import { postKeys } from './query-keys';
import type { PostsPage } from './types';

export function useGetPosts(username: string, enabled = true) {
  return useInfiniteQuery({
    queryKey: postKeys.list(username),
    enabled,
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) => {
      const params = new URLSearchParams({ limit: '10' });

      if (pageParam) {
        params.set('cursor', pageParam);
      }

      if (username.trim()) {
        params.set('username', username.trim());
      }

      return apiRequest<PostsPage>(`/posts?${params.toString()}`);
    },
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
  });
}
