import jwt from 'jsonwebtoken';

import { env } from '../config/env.ts';

export function createAuthToken(userId: string) {
  return jwt.sign({}, env.jwtSecret, { subject: userId, expiresIn: '7d' });
}

