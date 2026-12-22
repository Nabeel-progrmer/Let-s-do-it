import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { RefreshSession } from '../models/RefreshSession.js';
import { VerificationToken } from '../models/VerificationToken.js';
import { PasswordResetToken } from '../models/PasswordResetToken.js';
import { env } from '../config/env.js';
import { createToken, hashToken } from '../utils/crypto.js';
import { cleanString, normalizeEmail, validateEmail, validatePassword } from '../utils/validation.js';
import { clearAuthCookies, createRefreshSession, publicUser, setAuthCookies, signAccessToken } from '../utils/auth.js';
import { sendPasswordResetEmail, sendVerificationEmail } from '../services/emailService.js';
const genericRecovery = { success: true, data: { message: 'If an account matches, instructions will be sent shortly.' } };
function unavailable(res) { return res.status(503).json({ success: false, error: { code: 'AUTH_NOT_CONFIGURED', message: 'Authentication requires MongoDB and server secrets.' } }); }
async function issueSession(user, req, res) { const { token, session } = await createRefreshSession(user, req); setAuthCookies(res, signAccessToken(user._id, session._id), token); }
export async function register(req, res) {
  if (!env.authConfigured) return unavailable(res);
  const fullName = cleanString(req.body.fullName); const email = normalizeEmail(req.body.email); const password = req.body.password; const confirmation = req.body.passwordConfirmation;
  if (!fullName || !validateEmail(email) || !validatePassword(password) || password !== confirmation || req.body.acceptTerms !== true || req.body.acceptPrivacy !== true) return res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Enter a name, valid email, password with letters and numbers (10+ characters), matching confirmation, and accept both policies.' } });
  if (await User.exists({ email })) return res.status(400).json({ success: false, error: { code: 'REGISTRATION_UNAVAILABLE', message: 'Registration could not be completed with these details.' } });
  const user = await User.create({ fullName, email, passwordHash: await bcrypt.hash(password, 12), termsAcceptedAt: new Date(), privacyAcceptedAt: new Date() });
  const token = createToken(); await VerificationToken.create({ user: user._id, tokenHash: hashToken(token), expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000) });
  const delivery = await sendVerificationEmail({ email, token });
  const data = { message: 'Account created. Verify your email before using account features.', emailDelivery: delivery.delivered ? 'sent' : 'not-configured' };
  if (!delivery.delivered && env.nodeEnv !== 'production' && env.allowDevEmailPreview) data.devVerificationToken = token;
  return res.status(201).json({ success: true, data });
}
export async function login(req, res) {
  if (!env.authConfigured) return unavailable(res);
  const email = normalizeEmail(req.body.email); const user = await User.findOne({ email }).select('+passwordHash');
  if (!user || !(await bcrypt.compare(String(req.body.password || ''), user.passwordHash)) || user.accountStatus !== 'active') return res.status(401).json({ success: false, error: { code: 'INVALID_CREDENTIALS', message: 'Email or password is incorrect.' } });
  await issueSession(user, req, res); return res.json({ success: true, data: { user: publicUser(user) } });
}
export async function logout(req, res) { const token = req.cookies?.wayfarer_refresh; if (token) await RefreshSession.findOneAndUpdate({ tokenHash: hashToken(token), revokedAt: null }, { revokedAt: new Date() }); clearAuthCookies(res); return res.json({ success: true, data: { message: 'Signed out.' } }); }
export async function refresh(req, res) {
  if (!env.authConfigured) return unavailable(res);
  const raw = req.cookies?.wayfarer_refresh; if (!raw) return res.status(401).json({ success: false, error: { code: 'UNAUTHENTICATED', message: 'Session is no longer valid.' } });
  const session = await RefreshSession.findOne({ tokenHash: hashToken(raw) }).populate('user');
  if (session?.revokedAt && session.user) await RefreshSession.updateMany({ user: session.user._id, revokedAt: null }, { revokedAt: new Date() });
  if (!session || session.revokedAt || session.expiresAt < new Date() || !session.user || session.user.accountStatus !== 'active') { clearAuthCookies(res); return res.status(401).json({ success: false, error: { code: 'SESSION_REVOKED', message: 'Session is no longer valid.' } }); }
  session.revokedAt = new Date(); await session.save(); await issueSession(session.user, req, res); return res.json({ success: true, data: { user: publicUser(session.user) } });
}
export async function me(req, res) { return res.json({ success: true, data: { user: publicUser(req.auth.user) } }); }
export async function verifyEmail(req, res) { const record = await VerificationToken.findOne({ tokenHash: hashToken(req.body.token || ''), usedAt: null, expiresAt: { $gt: new Date() } }); if (!record) return res.status(400).json({ success: false, error: { code: 'TOKEN_INVALID', message: 'Verification link is invalid or expired.' } }); await User.findByIdAndUpdate(record.user, { emailVerifiedAt: new Date() }); record.usedAt = new Date(); await record.save(); return res.json({ success: true, data: { message: 'Email verified.' } }); }
export async function resendVerification(req, res) { if (!env.authConfigured) return res.json({ success: true, data: { message: 'If an account needs verification, instructions will be sent shortly.' } }); const user = await User.findOne({ email: normalizeEmail(req.body.email) }); if (user && !user.emailVerifiedAt) { const token = createToken(); await VerificationToken.create({ user: user._id, tokenHash: hashToken(token), expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000) }); const delivery = await sendVerificationEmail({ email: user.email, token }); if (!delivery.delivered && env.nodeEnv !== 'production' && env.allowDevEmailPreview) return res.json({ success: true, data: { message: 'Development verification token created.', devVerificationToken: token } }); } return res.json({ success: true, data: { message: 'If an account needs verification, instructions will be sent shortly.' } }); }
export async function forgotPassword(req, res) { if (!env.authConfigured) return res.json(genericRecovery); const email = normalizeEmail(req.body.email); const user = await User.findOne({ email }); if (user) { const token = createToken(); await PasswordResetToken.create({ user: user._id, tokenHash: hashToken(token), expiresAt: new Date(Date.now() + 60 * 60 * 1000) }); const delivery = await sendPasswordResetEmail({ email, token }); if (!delivery.delivered && env.nodeEnv !== 'production' && env.allowDevEmailPreview) return res.json({ ...genericRecovery, data: { ...genericRecovery.data, devResetToken: token } }); } return res.json(genericRecovery); }
export async function resetPassword(req, res) { const record = await PasswordResetToken.findOne({ tokenHash: hashToken(req.body.token || ''), usedAt: null, expiresAt: { $gt: new Date() } }); if (!record || !validatePassword(req.body.password) || req.body.password !== req.body.passwordConfirmation) return res.status(400).json({ success: false, error: { code: 'RESET_INVALID', message: 'Reset token or password is invalid.' } }); const user = await User.findById(record.user); user.passwordHash = await bcrypt.hash(req.body.password, 12); await user.save(); record.usedAt = new Date(); await record.save(); await RefreshSession.updateMany({ user: user._id, revokedAt: null }, { revokedAt: new Date() }); return res.json({ success: true, data: { message: 'Password updated. Please sign in again.' } }); }
