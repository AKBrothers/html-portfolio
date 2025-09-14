import { Application, Router } from 'express';
import authRoutes from './v1/auth.routes';
import memeRoutes from './v1/meme.routes';
import templateRoutes from './v1/template.routes';

export function registerRoutes(app: Application): void {
  const apiV1 = Router();
  apiV1.use('/auth', authRoutes);
  apiV1.use('/memes', memeRoutes);
  apiV1.use('/templates', templateRoutes);

  app.use('/api/v1', apiV1);
}

