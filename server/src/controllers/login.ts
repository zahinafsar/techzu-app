import { compare } from 'bcryptjs';
import type { Request, Response } from 'express';

import { prisma } from '../database.ts';
import { ApiError } from '../errors/api-error.ts';
import { loginSchema } from '../schemas/auth.ts';
import { createAuthToken } from '../services/auth-token.ts';

export async function login(request: Request, response: Response) {
  const input = loginSchema.parse(request.body);
  const user = await prisma.user.findUnique({
    where: { email: input.email },
    select: { id: true, name: true, username: true, email: true, passwordHash: true },
  });

  if (!user || !(await compare(input.password, user.passwordHash))) {
    throw new ApiError('Email or password is incorrect.', 401);
  }

  response.json({
    data: {
      token: createAuthToken(user.id),
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
      },
    },
  });
}

