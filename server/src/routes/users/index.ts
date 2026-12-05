import { Router } from 'express';

const router = Router();

// basic Users route to check if server is working 
router.get('/', (_req, res) => {
  res.json({ message: 'Users route is working.' });
});

export default router;