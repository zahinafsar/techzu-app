import type { Prisma } from '../generated/prisma/client.ts';

export function postInclude(userId: string) {
  return {
    author: {
      select: { id: true, name: true, username: true },
    },
    likes: {
      where: { userId },
      select: { userId: true },
    },
    comments: {
      orderBy: { createdAt: 'asc' as const },
      include: {
        author: {
          select: { id: true, name: true, username: true },
        },
      },
    },
    _count: {
      select: { likes: true },
    },
  } satisfies Prisma.PostInclude;
}

type PostResponseSource = Prisma.PostGetPayload<{ include: ReturnType<typeof postInclude> }>;

export function toPostResponse(post: PostResponseSource) {
  return {
    id: post.id,
    content: post.content,
    createdAt: post.createdAt,
    author: post.author,
    likedByMe: post.likes.length > 0,
    likeCount: post._count.likes,
    comments: post.comments,
  };
}

