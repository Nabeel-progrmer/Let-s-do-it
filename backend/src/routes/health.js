import { Router } from 'express';
import { env } from '../config/env.js';
import { isDatabaseReady } from '../config/database.js';
import { paymentState } from '../services/paymentProvider.js';
export const healthRouter = Router();
healthRouter.get('/', (req, res) => res.json({ success: true, data: { status: 'ok', service: 'global-ai-travel-companion-api', timestamp: new Date().toISOString() } }));
healthRouter.get('/live', (req, res) => res.json({ success: true, data: { status: 'alive', service: 'global-ai-travel-companion-api', version: env.appVersion, timestamp: new Date().toISOString() } }));
healthRouter.get('/ready', (req, res) => {
  const database = isDatabaseReady();
  const ready = Boolean(env.mongoUri) && database;
  const payload = { status: ready ? 'ready' : 'not_ready', version: env.appVersion, dependencies: { database: database ? 'connected' : env.mongoUri ? 'unavailable' : 'not_configured', ai: env.aiConfigured ? 'configured' : 'not_configured', email: env.emailProvider === 'disabled' ? 'disabled' : 'configured', payments: paymentState().ready ? 'configured' : 'disabled' } };
  return res.status(ready ? 200 : 503).json({ success: ready, data: payload });
});
