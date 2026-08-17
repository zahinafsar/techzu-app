import type { Request, Response } from 'express';

import { prisma } from '../database.ts';
import { ApiError } from '../errors/api-error.ts';
import { postIdSchema, setLikeSchema } from '../schemas/posts.ts';
import { notifyPostOwner } from '../services/notifications.ts';
import { postInclude, toPostResponse } from '../services/post-response.ts';

export async function setLike(request: Request, response: Response) {
  const userId = response.locals.userId as string;
  const { id: postId } = postIdSchema.parse(request.params);
  const { liked } = setLikeSchema.parse(request.body);
  const postExists = await prisma.post.findUnique({
    where: { id: postId },
    select: { id: true },
  });

  if (!postExists) {
    throw new ApiError('Post was not found.', 404);
  }

  const result = await prisma.$transaction(async (transaction) => {
    const existingLike = await transaction.like.findUnique({
      where: { userId_postId: { userId, postId } },
      select: { userId: true },
    });

    if (liked) {
      await transaction.like.upsert({
        where: { userId_postId: { userId, postId } },
        create: { userId, postId },
        update: {},
      });
    } else {
      await transaction.like.deleteMany({ where: { userId, postId } });
    }

    const post = await transaction.post.findUniqueOrThrow({
      where: { id: postId },
      include: postInclude(userId),
    });

    return { post, shouldNotify: liked && !existingLike };
  });

  if (result.shouldNotify) {
    await notifyPostOwner({ postId, actorId: userId, interaction: 'like' }).catch((error) => {
      console.error('Failed to send like notification.', error);
    });
  }

  response.json({ data: toPostResponse(result.post) });
}
