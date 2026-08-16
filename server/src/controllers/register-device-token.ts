import type { Request, Response } from 'express';

import { prisma } from '../database.ts';
import { registerDeviceTokenSchema } from '../schemas/notifications.ts';

export async function registerDeviceToken(request: Request, response: Response) {
  const userId = response.locals.userId as string;
  const input = registerDeviceTokenSchema.parse(request.body);

  await prisma.deviceToken.upsert({
    where: { token: input.token },
    create: {
      token: input.token,
      platform: input.platform,
      userId,
    },
    update: {
      platform: input.platform,
      userId,
    },
  });

  response.status(204).send();
}

