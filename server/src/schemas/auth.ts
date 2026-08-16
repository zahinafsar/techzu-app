import { z } from 'zod';

export const signupSchema = z.object({
  name: z.string().trim().min(2, 'Name must contain at least 2 characters.').max(100),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9_]{3,30}$/, 'Username must use 3-30 letters, numbers, or underscores.'),
  email: z.string().trim().toLowerCase().email('Email must be valid.'),
  password: z.string().min(8, 'Password must contain at least 8 characters.').max(72),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Email must be valid.'),
  password: z.string().min(1, 'Password is required.').max(72),
});
