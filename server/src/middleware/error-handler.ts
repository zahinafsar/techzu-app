import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';

import { Prisma } from '../generated/prisma/client.ts';
import { ApiError } from '../errors/api-error.ts';

export function errorHandler(
  error: unknown,
  _request: Request,
  response: Response,
  _next: NextFunction,
) {
  if (error instanceof ApiError) {
    response.status(error.status).json({ error: { message: error.message, status: error.status } });
    return;
  }

  if (error instanceof ZodError) {
    response.status(400).json({
      error: { message: error.issues[0]?.message ?? 'Request validation failed.', status: 400 },
    });
    return;
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
    response.status(409).json({
      error: { message: 'A record with those details already exists.', status: 409 },
    });
    return;
  }

  console.error(error);
  response.status(500).json({
    error: { message: 'Unexpected server error.', status: 500 },
  });
}

