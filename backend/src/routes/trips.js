import { Router } from 'express';
import { requireAuth, requireCsrf } from '../middleware/auth.js';
import { authRateLimit } from '../middleware/rateLimits.js';
import * as trips from '../controllers/tripController.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { expensesRouter } from './expenses.js';

export const tripsRouter = Router();
tripsRouter.use(requireAuth);
tripsRouter.get('/', authRateLimit, asyncHandler(trips.list));
tripsRouter.post('/', authRateLimit, requireCsrf, asyncHandler(trips.create));
tripsRouter.get('/:id', asyncHandler(trips.get));
tripsRouter.put('/:id', requireCsrf, asyncHandler(trips.update));
tripsRouter.post('/:id/duplicate', requireCsrf, asyncHandler(trips.duplicate));
tripsRouter.delete('/:id', requireCsrf, asyncHandler(trips.remove));
tripsRouter.use('/:tripId/expenses', expensesRouter);
