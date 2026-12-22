import { Router } from 'express';
import { requireAuth, requireCsrf } from '../middleware/auth.js';
import { authRateLimit } from '../middleware/rateLimits.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import * as expenses from '../controllers/expenseController.js';

export const expensesRouter = Router({ mergeParams: true });
expensesRouter.use(requireAuth);
expensesRouter.get('/budget', asyncHandler(expenses.getBudget));
expensesRouter.put('/budget', requireCsrf, asyncHandler(expenses.updateBudget));
expensesRouter.get('/summary', asyncHandler(expenses.summary));
expensesRouter.get('/currency-rates', asyncHandler(expenses.rates));
expensesRouter.post('/split-preview', requireCsrf, asyncHandler(expenses.splitPreview));
expensesRouter.get('/', authRateLimit, asyncHandler(expenses.listExpenses));
expensesRouter.post('/', authRateLimit, requireCsrf, asyncHandler(expenses.createExpense));
expensesRouter.put('/:expenseId', requireCsrf, asyncHandler(expenses.updateExpense));
expensesRouter.delete('/:expenseId', requireCsrf, asyncHandler(expenses.deleteExpense));
