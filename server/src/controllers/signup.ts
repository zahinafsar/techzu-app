import { hash } from 'bcryptjs';
import type { Request, Response } from 'express';

import { prisma } from '../database.ts';
import { ApiError } from '../errors/api-error.ts';
import { signupSchema } from '../schemas/auth.ts';
import { createAuthToken } from '../services/auth-token.ts';

export async function signup(request: Request, response: Response) {
  const input = signupSchema.parse(request.body);
  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [{ email: input.email }, { username: input.username }],
    },
    select: { id: true },
  });

  if (existingUser) {
    throw new ApiError('Email or username is already in use.', 409);
  }

  const passwordHash = await hash(input.password, 12);
  const user = await prisma.user.create({
    data: {
      name: input.name,
      username: input.username,
      email: input.email,
      passwordHash,
    },
    select: { id: true, name: true, username: true, email: true },
  });

  response.status(201).json({
    data: {
      token: createAuthToken(user.id),
      user,
    },
  });
}

