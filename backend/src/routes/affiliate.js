import { Router } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import * as affiliate from '../controllers/affiliateController.js';
export const affiliateRouter = Router();
affiliateRouter.get('/status', asyncHandler(affiliate.status));
