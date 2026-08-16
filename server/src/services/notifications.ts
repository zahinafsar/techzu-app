import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getMessaging } from 'firebase-admin/messaging';

import { env } from '../config/env.ts';
import { prisma } from '../database.ts';

function getFirebaseApp() {
  if (!env.firebase) {
    return null;
  }

  return (
    getApps()[0] ??
    initializeApp({
      credential: cert(env.firebase),
    })
  );
}

export async function notifyPostOwner({
  postId,
  actorId,
  interaction,
}: {
  postId: string;
  actorId: string;
  interaction: 'like' | 'comment';
}) {
  const firebaseApp = getFirebaseApp();

  if (!firebaseApp) {
    return;
  }

  const post = await prisma.post.findUnique({
    where: { id: postId },
    select: {
      authorId: true,
      author: {
        select: {
          deviceTokens: { select: { token: true } },
        },
      },
    },
  });

  if (!post || post.authorId === actorId || post.author.deviceTokens.length === 0) {
    return;
  }

  const actor = await prisma.user.findUnique({
    where: { id: actorId },
    select: { name: true },
  });

  if (!actor) {
    return;
  }

  const tokens = post.author.deviceTokens.map(({ token }) => token);
  const result = await getMessaging(firebaseApp).sendEachForMulticast({
    tokens,
    notification: {
      title: interaction === 'like' ? 'New like' : 'New comment',
      body:
        interaction === 'like'
          ? `${actor.name} liked your post.`
          : `${actor.name} commented on your post.`,
    },
    data: { postId, interaction },
  });
  const invalidTokens = result.responses.flatMap((item, index) => {
    const code = item.error?.code;

    return code === 'messaging/registration-token-not-registered' ||
      code === 'messaging/invalid-argument'
      ? [tokens[index]]
      : [];
  });

  if (invalidTokens.length > 0) {
    await prisma.deviceToken.deleteMany({
      where: { token: { in: invalidTokens.filter((token) => token !== undefined) } },
    });
  }
}
