export const postKeys = {
  all: ['posts'] as const,
  list: (username: string) => ['posts', { username }] as const,
};

