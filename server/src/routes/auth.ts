import { Router } from 'express';

import { login } from '../controllers/login.ts';
import { signup } from '../controllers/signup.ts';

export const authRouter = Router();

authRouter.post('/signup', signup);
authRouter.post('/login', login);

