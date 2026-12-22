import crypto from 'node:crypto';
import { OAuth2Client } from 'google-auth-library';
import { User } from '../models/User.js';
import { env } from '../config/env.js';
import { createRefreshSession, setAuthCookies, signAccessToken } from '../utils/auth.js';
import { createToken, safeEqual } from '../utils/crypto.js';
const oauthClient = new OAuth2Client(env.googleClientId, env.googleClientSecret, env.googleCallbackUrl);
const GOOGLE_LOGIN_ENABLED = false;
const oauthCookie = { httpOnly: true, secure: env.nodeEnv === 'production', sameSite: 'lax', path: '/', maxAge: 10 * 60 * 1000 };
function redirect(res, status) { return res.redirect(`${env.frontendUrl}/login?google=${encodeURIComponent(status)}`); }
export function startGoogle(req, res) {
  if (!GOOGLE_LOGIN_ENABLED) return res.status(503).json({ success: false, error: { code: 'GOOGLE_LOGIN_DISABLED', message: 'Google Login is temporarily unavailable.' } });
  if (!env.authConfigured || !env.googleConfigured) return res.status(503).json({ success: false, error: { code: 'GOOGLE_NOT_CONFIGURED', message: 'Google sign-in is not configured.' } });
  const state = createToken(24); const verifier = createToken(48); const challenge = crypto.createHash('sha256').update(verifier).digest('base64url');
  res.cookie('wayfarer_oauth_state', state, oauthCookie); res.cookie('wayfarer_oauth_verifier', verifier, oauthCookie);
  const query = new URLSearchParams({ client_id: env.googleClientId, redirect_uri: env.googleCallbackUrl, response_type: 'code', scope: 'openid email profile', state, code_challenge: challenge, code_challenge_method: 'S256', access_type: 'online', prompt: 'select_account' });
  return res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${query.toString()}`);
}
export async function googleCallback(req, res) {
  if (!GOOGLE_LOGIN_ENABLED) return res.status(503).json({ success: false, error: { code: 'GOOGLE_LOGIN_DISABLED', message: 'Google Login is temporarily unavailable.' } });
  if (!env.authConfigured || !env.googleConfigured) return redirect(res, 'not-configured');
  const stateOkay = safeEqual(req.query.state, req.cookies?.wayfarer_oauth_state); const code = String(req.query.code || ''); const verifier = req.cookies?.wayfarer_oauth_verifier;
  res.clearCookie('wayfarer_oauth_state', { ...oauthCookie, maxAge: undefined }); res.clearCookie('wayfarer_oauth_verifier', { ...oauthCookie, maxAge: undefined });
  if (!stateOkay || !code || !verifier) return redirect(res, 'invalid-state');
  try {
    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ code, client_id: env.googleClientId, client_secret: env.googleClientSecret, redirect_uri: env.googleCallbackUrl, grant_type: 'authorization_code', code_verifier: verifier }) });
    if (!tokenResponse.ok) return redirect(res, 'authorization-failed');
    const tokens = await tokenResponse.json(); const ticket = await oauthClient.verifyIdToken({ idToken: tokens.id_token, audience: env.googleClientId }); const payload = ticket.getPayload();
    if (!payload || payload.iss !== 'https://accounts.google.com' || !payload.sub || payload.email_verified !== true || !payload.email) return redirect(res, 'identity-unverified');
    let user = await User.findOne({ googleSubject: payload.sub });
    if (!user) {
      const email = payload.email.toLowerCase(); const existing = await User.findOne({ email });
      if (existing && !existing.emailVerifiedAt) return redirect(res, 'account-linking-required');
      if (existing) { existing.googleSubject = payload.sub; if (!existing.authProviders.includes('google')) existing.authProviders.push('google'); if (!existing.emailVerifiedAt) existing.emailVerifiedAt = new Date(); await existing.save(); user = existing; }
      else user = await User.create({ fullName: String(payload.name || payload.email.split('@')[0]).slice(0, 120), email, googleSubject: payload.sub, authProviders: ['google'], emailVerifiedAt: new Date(), termsAcceptedAt: new Date(), privacyAcceptedAt: new Date() });
    }
    if (user.accountStatus !== 'active') return redirect(res, 'account-unavailable');
    const raw = await createRefreshSession(user, req); setAuthCookies(res, signAccessToken(user._id, raw.session._id), raw.token); return res.redirect(`${env.frontendUrl}/dashboard?google=success`);
  } catch (error) { console.error(`[google-auth] verification failed: ${error.message}`); return redirect(res, 'authorization-failed'); }
}
