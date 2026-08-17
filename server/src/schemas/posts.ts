import { z } from 'zod';

export const getPostsSchema = z.object({
  cursor: z.string().trim().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(30).default(10),
  username: z.string().trim().max(30).optional(),
});

export const createPostSchema = z.object({
  content: z.string().trim().min(1, 'Post content is required.').max(280),
});

export const postIdSchema = z.object({
  id: z.string().trim().min(1, 'Post ID is required.'),
});

export const setLikeSchema = z.object({
  liked: z.boolean(),
});

export const createCommentSchema = z.object({
  content: z.string().trim().min(1, 'Comment content is required.').max(280),
});
