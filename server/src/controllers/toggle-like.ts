import type { Request, Response } from 'express';

import { prisma } from '../database.ts';
import { ApiError } from '../errors/api-error.ts';
import { Prisma } from '../generated/prisma/client.ts';
import { postIdSchema } from '../schemas/posts.ts';
import { postInclude, toPostResponse } from '../services/post-response.ts';
import { notifyPostOwner } from '../services/notifications.ts';

async function toggleLikeWithRetry(userId: string, postId: string) {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      return await prisma.$transaction(
        async (transaction) => {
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

          const post = await transaction.post.findUniqueOrThrow({
            where: { id: postId },
            include: postInclude(userId),
          });

          return { post, liked: !existingLike };
        },
        { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
      );
    } catch (error) {
      const shouldRetry =
        error instanceof Prisma.PrismaClientKnownRequestError &&
        ['P2002', 'P2025', 'P2034'].includes(error.code) &&
        attempt < 3;

      if (!shouldRetry) {
        throw error;
      }
    }
  }

  throw new Error('Unable to update the reaction.');
}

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

  const result = await toggleLikeWithRetry(userId, postId);

  if (result.liked) {
    await notifyPostOwner({ postId, actorId: userId, interaction: 'like' }).catch((error) => {
      console.error('Failed to send like notification.', error);
    });
  }

  response.json({ data: toPostResponse(result.post) });
}
