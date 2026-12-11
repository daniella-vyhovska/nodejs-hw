import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { errors } from 'celebrate';
import cookieParser from 'cookie-parser';

import { connectMongoDB } from './db/connectMongoDB.js';

import notesRouter from './routes/notesRoutes.js';

import { logger } from './middleware/logger.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { errorHandler } from './middleware/errorHandler.js';
import authRouter from './routes/authRoutes.js';

const bootstrap = async () => {
  await connectMongoDB();

  const app = express();

  app.use(logger);

  app.use(express.json());

  app.use(cors());

  // Реєстрація роутів
  app.use(notesRouter);

  // 404 для неіснуючих маршрутів
  app.use(notFoundHandler);

  // celebrate validation errors
  app.use(errors());

  // загальний error handler
  app.use(errorHandler);

  app.use(cookieParser());

  app.use(authRouter);
  app.use(notesRouter);

  const PORT = Number(process.env.PORT) || 3000;

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

bootstrap();
