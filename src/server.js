import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { errors } from 'celebrate';

import { connectMongoDB } from './db/connectMongoDB.js';

import authRouter from './routes/authRoutes.js';
import notesRouter from './routes/notesRoutes.js';

import { logger } from './middleware/logger.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { errorHandler } from './middleware/errorHandler.js';
import userRouter from './routes/userRoutes.js';

const bootstrap = async () => {
  await connectMongoDB();

  const app = express();

  app.use(logger);
  app.use(express.json());
  app.use(cors());

  // cookieParser ОБОВ'ЯЗКОВО ДО роутів
  app.use(cookieParser());

  // роутери
  app.use(authRouter);
  app.use(notesRouter);
  app.use(userRouter);

  // celebrate
  app.use(errors());

  // 404
  app.use(notFoundHandler);

  // error handler
  app.use(errorHandler);

  const PORT = Number(process.env.PORT) || 3000;

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

bootstrap();
