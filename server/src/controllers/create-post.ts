import type { Request, Response } from 'express';

import { prisma } from '../database.ts';
import { createPostSchema } from '../schemas/posts.ts';
import { postInclude, toPostResponse } from '../services/post-response.ts';

export async function createPost(request: Request, response: Response) {
  const userId = response.locals.userId as string;
  const input = createPostSchema.parse(request.body);
  const post = await prisma.post.create({
    data: {
      content: input.content,
      authorId: userId,
    },
    include: postInclude(userId),
  });

  response.status(201).json({ data: toPostResponse(post) });
}

