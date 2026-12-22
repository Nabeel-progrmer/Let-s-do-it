import { Router } from 'express';
import { requireAuth, requireCsrf } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import * as partners from '../controllers/partnerController.js';
export const partnersRouter = Router();
partnersRouter.use(requireAuth);
partnersRouter.post('/applications', requireCsrf, asyncHandler(partners.apply));
partnersRouter.get('/profile', asyncHandler(partners.profile));
