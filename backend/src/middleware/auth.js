import { User } from '../models/User.js';
import { verifyAccessToken } from '../utils/auth.js';
import { env } from '../config/env.js';
export async function requireAuth(req, res, next) {
  try {
    if (!env.authConfigured) return res.status(503).json({ success: false, error: { code: 'AUTH_NOT_CONFIGURED', message: 'Authentication is not configured.' } });
    const token = req.cookies?.wayfarer_access;
    if (!token) return res.status(401).json({ success: false, error: { code: 'UNAUTHENTICATED', message: 'Sign in is required.' } });
    const payload = verifyAccessToken(token);
    const user = await User.findById(payload.sub);
    if (!user || user.accountStatus !== 'active') return res.status(401).json({ success: false, error: { code: 'UNAUTHENTICATED', message: 'Session is no longer valid.' } });
    req.auth = { user, sessionId: payload.sid };
    next();
  } catch { return res.status(401).json({ success: false, error: { code: 'UNAUTHENTICATED', message: 'Session is no longer valid.' } }); }
}
export function requireCsrf(req, res, next) { if (!req.cookies?.wayfarer_csrf || req.get('x-csrf-token') !== req.cookies.wayfarer_csrf) return res.status(403).json({ success: false, error: { code: 'CSRF_FAILED', message: 'Security token is missing or invalid.' } }); next(); }
