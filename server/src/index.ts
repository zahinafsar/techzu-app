import cors from 'cors';
import express from 'express';
import type { Request, Response } from 'express';
import morgan from 'morgan';

import { env } from './config/env.ts';
import { authenticate } from './middleware/authenticate.ts';
import { errorHandler } from './middleware/error-handler.ts';
import { authRouter } from './routes/auth.ts';
import { notificationsRouter } from './routes/notifications.ts';
import { postsRouter } from './routes/posts.ts';

const app = express();

app.use(morgan('dev'));
app.use(cors());
app.use(express.json({ limit: '16kb' }));

app.get('/api/health', (_request, response) => {
  response.json({ data: { status: 'ok' } });
});

app.use('/api/auth', authRouter);
app.use('/api/posts', authenticate, postsRouter);
app.use('/api/notifications', authenticate, notificationsRouter);

app.use((request: Request, response: Response) => {
  response.status(404).json({
    error: {
      message: `No endpoint matches ${request.method} ${request.originalUrl}.`,
      status: 404,
    },
  });
});

app.use(errorHandler);

app.listen(env.port, () => {
  console.log(`Server listening on http://localhost:${env.port}`);
});
