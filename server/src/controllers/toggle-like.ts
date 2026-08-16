import type { Request, Response } from 'express';

import { prisma } from '../database.ts';
import { ApiError } from '../errors/api-error.ts';
import { postIdSchema } from '../schemas/posts.ts';
import { postInclude, toPostResponse } from '../services/post-response.ts';

export async function toggleLike(request: Request, response: Response) {
  const userId = response.locals.userId as string;
  const { id: postId } = postIdSchema.parse(request.params);
  const postExists = await prisma.post.findUnique({
    where: { id: postId },
    select: { id: true },
  });

  if (!postExists) {
    throw new ApiError('Post was not found.', 404);
  }

  const post = await prisma.$transaction(async (transaction) => {
    const existingLike = await transaction.like.findUnique({
      where: { userId_postId: { userId, postId } },
      select: { userId: true },
    });

    if (existingLike) {
      await transaction.like.delete({
        where: { userId_postId: { userId, postId } },
      });
    } else {
      await transaction.like.create({ data: { userId, postId } });
    }

    return transaction.post.findUniqueOrThrow({
      where: { id: postId },
      include: postInclude(userId),
    });
  });

  response.json({ data: toPostResponse(post) });
}

