import { Router } from 'express';

import { registerDeviceToken } from '../controllers/register-device-token.ts';

export const notificationsRouter = Router();

notificationsRouter.put('/token', registerDeviceToken);

