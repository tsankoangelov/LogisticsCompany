import 'dotenv/config';
import cors from 'cors';
import express, { type ErrorRequestHandler } from 'express';
import { createPool } from 'mysql2/promise';

const app = express();
const port = Number(process.env.SERVER_PORT ?? '3000');
const clientOrigin = process.env.CLIENT_URI ?? 'http://localhost:5173';

const { DB_USER, DB_PASSWORD, DB_NAME } = process.env;

if (!DB_USER || !DB_PASSWORD || !DB_NAME) {
  throw new Error('Set DB_USER, DB_PASSWORD and DB_NAME in server/.env.');
}

const db = createPool({
  host: process.env.DB_HOST ?? '127.0.0.1',
  port: Number(process.env.DB_PORT ?? '3306'),
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
});

app.use(cors({ origin: clientOrigin }));
app.use(express.json());

const routes = express.Router();

routes.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

routes.get('/health/db', async (_req, res, next) => {
  try {
    await db.query('SELECT id FROM `COMPANY` LIMIT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    next(error);
  }
});

app.use(routes);

const handleError: ErrorRequestHandler = (error, _req, res, next) => {
  console.error(error);

  if (res.headersSent) {
    next(error);
    return;
  }

  res.status(500).json({ message: 'Internal server error' });
};

app.use(handleError);

app.listen(port, '127.0.0.1', () => {
  console.log(`Express server running at http://127.0.0.1:${port}`);
});