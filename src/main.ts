import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import linkRoutes from './routes/links';
import { HttpError } from './errors/HttpError';
import { ERROR_MESSAGES } from './constants';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/links', linkRoutes);

app.get('/health', (_req, res) => {
  res
    .status(200)
    .json({ status: 'OK', message: 'Link Shortener API is running' });
});

app.use('*', (_req, res) => {
  res.status(404).json({ error: ERROR_MESSAGES.route_not_found });
});

app.use(
  (err: unknown, _req: Request, res: Response, _next: NextFunction): void => {
    if (err instanceof HttpError) {
      res.status(err.statusCode).json({ error: err.message });
      return;
    }

    console.error(err);
    res.status(500).json({ error: ERROR_MESSAGES.internal_error });
  },
);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

export default app;
