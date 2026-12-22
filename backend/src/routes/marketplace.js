import { Router } from 'express';
import { requireAuth, requireCsrf } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import * as marketplace from '../controllers/marketplaceController.js';
export const marketplaceRouter = Router();
marketplaceRouter.get('/listings', asyncHandler(marketplace.list));
marketplaceRouter.get('/listings/:id', asyncHandler(marketplace.get));
marketplaceRouter.post('/listings/:id/inquiries', requireAuth, requireCsrf, asyncHandler(marketplace.inquire));
