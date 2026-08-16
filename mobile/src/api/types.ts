import type { Post, UserSummary } from '../models';

export type AuthUser = UserSummary & {
  email: string;
};

export type AuthSession = {
  token: string;
  user: AuthUser;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type SignupInput = {
  name: string;
  username: string;
  email: string;
  password: string;
};

export type PostsPage = {
  items: Post[];
  nextCursor: string | null;
};

