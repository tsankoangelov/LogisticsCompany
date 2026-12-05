// just a simple health check route to verify that the server is running and the database connection is working

import { Router } from 'express';
import type { Pool } from 'mysql2/promise';

const router = Router();

// Health check route
router.get('/', (_req, res) => {
  res.json({ status: 'ok' });
});

//  Database connection check route
router.get('/db', async (req, res, next) => {
  try {
    const db = req.app.locals.db as Pool;

    await db.query('SELECT id FROM `COMPANY` LIMIT 1');

    res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    next(error);
  }
});

export default router;