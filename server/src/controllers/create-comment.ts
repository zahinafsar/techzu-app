import type { Request, Response } from 'express';

import { prisma } from '../database.ts';
import { ApiError } from '../errors/api-error.ts';
import { createCommentSchema, postIdSchema } from '../schemas/posts.ts';
import { postInclude, toPostResponse } from '../services/post-response.ts';
import { notifyPostOwner } from '../services/notifications.ts';

export async function createComment(request: Request, response: Response) {
  const userId = response.locals.userId as string;
  const { id: postId } = postIdSchema.parse(request.params);
  const input = createCommentSchema.parse(request.body);
  const postExists = await prisma.post.findUnique({
    where: { id: postId },
    select: { id: true },
  });

  if (!postExists) {
    throw new ApiError('Post was not found.', 404);
  }

  const post = await prisma.$transaction(async (transaction) => {
    await transaction.comment.create({
      data: {
        content: input.content,
        authorId: userId,
        postId,
      },
    });

    return transaction.post.findUniqueOrThrow({
      where: { id: postId },
      include: postInclude(userId),
    });
  });

  await notifyPostOwner({ postId, actorId: userId, interaction: 'comment' }).catch((error) => {
    console.error('Failed to send comment notification.', error);
  });

  response.status(201).json({ data: toPostResponse(post) });
}
