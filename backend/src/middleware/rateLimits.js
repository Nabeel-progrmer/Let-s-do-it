import rateLimit from 'express-rate-limit';
const standard = { standardHeaders: true, legacyHeaders: false, message: { success: false, error: { code: 'RATE_LIMITED', message: 'Too many attempts. Please try again later.' } } };
export const authRateLimit = rateLimit({ ...standard, windowMs: 15 * 60 * 1000, limit: 20 });
export const recoveryRateLimit = rateLimit({ ...standard, windowMs: 60 * 60 * 1000, limit: 8 });
export const exportRateLimit = rateLimit({ ...standard, windowMs: 24 * 60 * 60 * 1000, limit: 2 });
