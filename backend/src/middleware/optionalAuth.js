import { User } from '../models/User.js';
import { verifyAccessToken } from '../utils/auth.js';
export async function optionalAuth(req, res, next) { try { const token = req.cookies?.wayfarer_access; if (token) { const payload = verifyAccessToken(token); const user = await User.findById(payload.sub); if (user?.accountStatus === 'active') req.auth = { user, sessionId: payload.sid }; } } catch { /* Public discovery remains available when a session is invalid. */ } next(); }
