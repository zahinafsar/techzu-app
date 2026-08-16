import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

import { env } from '../config/env.ts';
import { ApiError } from '../errors/api-error.ts';

export function authenticate(request: Request, response: Response, next: NextFunction) {
  const authorization = request.header('authorization');

  if (!authorization?.startsWith('Bearer ')) {
    throw new ApiError('Authentication is required.', 401);
  }

  const token = authorization.slice(7).trim();

  if (!token) {
    throw new ApiError('Authentication is required.', 401);
  }

  try {
    const payload = jwt.verify(token, env.jwtSecret);

    if (typeof payload === 'string' || typeof payload.sub !== 'string') {
      throw new Error();
    }

    response.locals.userId = payload.sub;
    next();
  } catch {
    throw new ApiError('Authentication token is invalid or expired.', 401);
  }
}

