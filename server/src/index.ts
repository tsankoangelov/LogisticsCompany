import 'dotenv/config';
import cors from 'cors';
import express, { type ErrorRequestHandler } from 'express';

const app = express();
const port = Number(process.env.SERVER_PORT ?? '3000');
const clientOrigin = process.env.CLIENT_URI ?? 'http://localhost:5173';

app.use(cors({ origin: clientOrigin }));
app.use(express.json());

const routes = express.Router();

routes.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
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