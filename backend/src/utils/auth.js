import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { createToken, hashToken } from './crypto.js';
import { RefreshSession } from '../models/RefreshSession.js';
export const ACCESS_COOKIE = 'wayfarer_access';
export const REFRESH_COOKIE = 'wayfarer_refresh';
export const CSRF_COOKIE = 'wayfarer_csrf';
const cookieOptions = (httpOnly) => ({ httpOnly, secure: env.nodeEnv === 'production', sameSite: 'lax', domain: env.cookieDomain, path: '/' });
export function setAuthCookies(res, accessToken, refreshToken) { res.cookie(ACCESS_COOKIE, accessToken, { ...cookieOptions(true), maxAge: 15 * 60 * 1000 }); res.cookie(REFRESH_COOKIE, refreshToken, { ...cookieOptions(true), maxAge: 30 * 24 * 60 * 60 * 1000 }); res.cookie(CSRF_COOKIE, createToken(24), { ...cookieOptions(false), maxAge: 30 * 24 * 60 * 60 * 1000 }); }
export function clearAuthCookies(res) { [ACCESS_COOKIE, REFRESH_COOKIE, CSRF_COOKIE].forEach((name) => res.clearCookie(name, cookieOptions(name === ACCESS_COOKIE || name === REFRESH_COOKIE))); }
export function signAccessToken(userId, sessionId) { return jwt.sign({ sub: userId.toString(), sid: sessionId.toString() }, env.accessSecret, { expiresIn: '15m' }); }
export function verifyAccessToken(token) { return jwt.verify(token, env.accessSecret); }
export async function createRefreshSession(user, req) { const token = createToken(48); const session = await RefreshSession.create({ user: user._id, tokenHash: hashToken(token), expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), userAgent: String(req.get('user-agent') || '').slice(0, 300) }); return { token, session }; }
export function publicUser(user) { return { id: user._id, fullName: user.fullName, email: user.email, profile: user.profile, emailVerified: Boolean(user.emailVerifiedAt), accountStatus: user.accountStatus, createdAt: user.createdAt }; }
