import { env } from '../config/env.js';
export async function sendVerificationEmail({ email, token }) { return deliver('verification', email, token); }
export async function sendPasswordResetEmail({ email, token }) { return deliver('password-reset', email, token); }
async function deliver(kind, email, token) {
  if (env.emailProvider === 'disabled') return { delivered: false, reason: 'Email delivery is not configured.' };
  if (env.emailProvider === 'console') { console.log(`[email] ${kind} delivery prepared for configured recipient.`); return { delivered: false, reason: 'Console provider is development-only.' }; }
  return { delivered: false, reason: `Unsupported email provider: ${env.emailProvider}` };
}
