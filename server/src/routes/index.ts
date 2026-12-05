import { Router } from 'express';

import userRoutes from './users/index.ts';

const router = Router();

router.use('/users', userRoutes);

export default router;