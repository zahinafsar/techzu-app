import type { Request, Response } from 'express';

import { prisma } from '../database.ts';
import { getPostsSchema } from '../schemas/posts.ts';
import { postInclude, toPostResponse } from '../services/post-response.ts';

export async function getPosts(request: Request, response: Response) {
  const userId = response.locals.userId as string;
  const input = getPostsSchema.parse(request.query);
  const posts = await prisma.post.findMany({
    where: input.username
      ? {
          author: {
            username: { contains: input.username, mode: 'insensitive' },
          },
        }
      : undefined,
    cursor: input.cursor ? { id: input.cursor } : undefined,
    skip: input.cursor ? 1 : undefined,
    take: input.limit + 1,
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    include: postInclude(userId),
  });
  const hasMore = posts.length > input.limit;
  const items = posts.slice(0, input.limit);

  response.json({
    data: {
      items: items.map(toPostResponse),
      nextCursor: hasMore ? items.at(-1)?.id : null,
    },
  });
}

