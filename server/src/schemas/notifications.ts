import { z } from 'zod';

export const registerDeviceTokenSchema = z.object({
  token: z.string().trim().min(1, 'Device token is required.'),
  platform: z.enum(['android', 'ios']),
});

