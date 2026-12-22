import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { RefreshSession } from '../models/RefreshSession.js';
import { publicUser } from '../utils/auth.js';
import { cleanString, validatePassword } from '../utils/validation.js';
import { buildAccountExport, deleteAccountData } from '../services/accountDataService.js';
export async function getProfile(req, res) { return res.json({ success: true, data: { user: publicUser(req.auth.user) } }); }
export async function updateProfile(req, res) { const allowed = { fullName: cleanString(req.body.fullName), profilePictureUrl: cleanString(req.body.profilePictureUrl, 500), countryOfResidence: cleanString(req.body.countryOfResidence, 100), preferredLanguage: cleanString(req.body.preferredLanguage, 20) }; if (!allowed.fullName) return res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Full name is required.' } }); const user = await User.findByIdAndUpdate(req.auth.user._id, { $set: { fullName: allowed.fullName, 'profile.profilePictureUrl': allowed.profilePictureUrl, 'profile.countryOfResidence': allowed.countryOfResidence, 'profile.preferredLanguage': allowed.preferredLanguage } }, { new: true }); return res.json({ success: true, data: { user: publicUser(user) } }); }
export async function changePassword(req, res) { if (!validatePassword(req.body.newPassword) || req.body.newPassword !== req.body.passwordConfirmation) return res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Use a 10+ character password with letters and numbers.' } }); const user = await User.findById(req.auth.user._id).select('+passwordHash'); if (!(await bcrypt.compare(String(req.body.currentPassword || ''), user.passwordHash))) return res.status(400).json({ success: false, error: { code: 'INVALID_PASSWORD', message: 'Current password is incorrect.' } }); user.passwordHash = await bcrypt.hash(req.body.newPassword, 12); await user.save(); await RefreshSession.updateMany({ user: user._id, revokedAt: null, _id: { $ne: req.auth.sessionId } }, { revokedAt: new Date() }); return res.json({ success: true, data: { message: 'Password changed.' } }); }
export async function listSessions(req, res) { const sessions = await RefreshSession.find({ user: req.auth.user._id, revokedAt: null, expiresAt: { $gt: new Date() } }).sort({ createdAt: -1 }).select('createdAt expiresAt userAgent'); return res.json({ success: true, data: { sessions: sessions.map((session) => ({ id: session._id, createdAt: session.createdAt, expiresAt: session.expiresAt, userAgent: session.userAgent || 'Unknown device', current: session._id.toString() === req.auth.sessionId })) } }); }
export async function revokeSession(req, res) { if (req.params.id === req.auth.sessionId) return res.status(400).json({ success: false, error: { code: 'CURRENT_SESSION', message: 'Use logout to end the current session.' } }); await RefreshSession.findOneAndUpdate({ _id: req.params.id, user: req.auth.user._id, revokedAt: null }, { revokedAt: new Date() }); return res.json({ success: true, data: { message: 'Session revoked.' } }); }
export async function logoutAll(req, res) { await RefreshSession.updateMany({ user: req.auth.user._id, revokedAt: null }, { revokedAt: new Date() }); return res.json({ success: true, data: { message: 'All sessions revoked.' } }); }
export async function requestExport(req, res) { const payload = await buildAccountExport(req.auth.user._id); return res.json({ success: true, data: { export: payload } }); }
export async function deleteAccount(req, res) {
  if (req.body.confirmation !== 'DELETE MY ACCOUNT') return res.status(400).json({ success: false, error: { code: 'CONFIRMATION_REQUIRED', message: 'Type DELETE MY ACCOUNT to confirm.' } });
  const userId = req.auth.user._id;
  await User.findByIdAndUpdate(userId, { accountStatus: 'deletion_requested' });
  try {
    const deleted = await deleteAccountData(userId);
    return res.json({ success: true, data: { status: 'deleted', message: 'Your account and product data have been deleted. Operational or legally required records may follow the documented retention policy.', deleted } });
  } catch (error) {
    await User.findByIdAndUpdate(userId, { accountStatus: 'deletion_requested' }).catch(() => {});
    error.statusCode = 503;
    error.code = 'DELETION_PENDING';
    error.message = 'Account deletion could not be completed. The account is locked and the deletion can be safely retried.';
    throw error;
  }
}
