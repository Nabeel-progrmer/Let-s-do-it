import 'dotenv/config';
import dns from 'node:dns';
import http from 'node:http';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { app } from '../src/app.js';
import { connectDatabase } from '../src/config/database.js';
import { env } from '../src/config/env.js';
import { User } from '../src/models/User.js';
import { Conversation } from '../src/models/Conversation.js';
import { ConversationMessage } from '../src/models/ConversationMessage.js';
import { signAccessToken } from '../src/utils/auth.js';
import { getEffectiveEntitlement } from '../src/services/entitlementService.js';
import { ComplimentaryEntitlement } from '../src/models/ComplimentaryEntitlement.js';

dns.setServers(['1.1.1.1']); let server; let user; let ownerUser; let ownerCreated = false; let conversation; let refundConversation;
async function request(base, path, options = {}) { const response = await fetch(`${base}${path}`, { ...options, headers: { 'content-type': 'application/json', ...options.headers } }); return { status: response.status, body: await response.json() }; }
try {
  if (!await connectDatabase()) throw new Error('database connection failed');
  user = await User.create({ fullName: 'AI integration probe', email: `ai-probe-${Date.now()}@invalid.test`, passwordHash: bcrypt.hashSync('ProbeOnly12345', 4), termsAcceptedAt: new Date(), privacyAcceptedAt: new Date() });
  server = http.createServer(app); await new Promise((resolve) => server.listen(0, resolve));
  const base = `http://127.0.0.1:${server.address().port}/api`;
  const headers = (csrf = false) => ({ Cookie: `wayfarer_access=${signAccessToken(user._id, new mongoose.Types.ObjectId())}; wayfarer_csrf=ai-probe-csrf`, ...(csrf ? { 'x-csrf-token': 'ai-probe-csrf' } : {}) });
  const created = await request(base, '/ai/conversations', { method: 'POST', headers: headers(true), body: '{}' });
  if (created.status !== 201) throw new Error(`conversation create ${created.status}`);
  conversation = created.body.data.conversation;
  const result = await request(base, `/ai/conversations/${conversation._id}/messages`, { method: 'POST', headers: headers(true), body: JSON.stringify({ content: 'Reply with exactly: OK' }) });
  const read = await request(base, `/ai/conversations/${conversation._id}`, { headers: headers() });
  const messageCount = read.body.data.messages.length;
  const succeeded = result.status === 200 && messageCount === 2 && read.body.data.messages[1].role === 'assistant';
  const failedHonestly = result.status !== 200 && messageCount === 1 && read.body.data.messages[0].role === 'user';
  if (!succeeded && !failedHonestly) throw new Error('AI response or failure persistence behavior failed');
  const status = await request(base, '/ai/conversations/status', { headers: headers() });
  if (status.status !== 200 || status.body.data.credits.allowance !== (env.premiumMonthlyAiCredits || 300) && status.body.data.credits.allowance !== (env.freeMonthlyAiCredits || 30)) throw new Error('credit status failed');
  const beforeRefundBalance = status.body.data.credits.balance;
  const refundCreated = await request(base, '/ai/conversations', { method: 'POST', headers: headers(true), body: '{}' });
  refundConversation = refundCreated.body.data.conversation;
  const refundResult = await request(base, `/ai/conversations/${refundConversation._id}/messages`, { method: 'POST', headers: headers(true), body: JSON.stringify({ content: 'Refund probe', provider: 'unsupported-provider' }) });
  const refundRead = await request(base, `/ai/conversations/${refundConversation._id}`, { headers: headers() });
  const afterRefund = await request(base, '/ai/conversations/status', { headers: headers() });
  if (refundResult.status !== 502 || refundRead.body.data.messages.length !== 1 || afterRefund.body.data.credits.balance !== beforeRefundBalance) throw new Error('failed AI credit refund behavior failed');
  ownerUser = await User.findOne({ email: env.ownerPremiumEmail });
  if (!ownerUser) { ownerUser = await User.create({ fullName: 'Owner entitlement probe', email: env.ownerPremiumEmail, emailVerifiedAt: new Date(), passwordHash: bcrypt.hashSync('ProbeOnly12345', 4), termsAcceptedAt: new Date(), privacyAcceptedAt: new Date() }); ownerCreated = true; }
  const ownerEntitlement = await getEffectiveEntitlement(ownerUser);
  if (!ownerEntitlement.ownerComplimentary || ownerEntitlement.plan !== 'premium') throw new Error('owner entitlement failed');
  console.log(JSON.stringify({ connected: true, conversationCrud: true, aiEnabled: env.aiEnabled, provider: env.aiProvider || null, providerResponse: succeeded, failureHonest: failedHonestly, creditStatus: true, ownerComplimentary: true }));
} finally {
  if (conversation) await ConversationMessage.deleteMany({ conversation: conversation._id }).catch(() => {});
  if (conversation) await Conversation.deleteOne({ _id: conversation._id }).catch(() => {});
  if (refundConversation) await ConversationMessage.deleteMany({ conversation: refundConversation._id }).catch(() => {});
  if (refundConversation) await Conversation.deleteOne({ _id: refundConversation._id }).catch(() => {});
  if (user) await User.deleteOne({ _id: user._id }).catch(() => {});
  if (ownerUser && ownerCreated) { await ComplimentaryEntitlement.deleteOne({ user: ownerUser._id }).catch(() => {}); await User.deleteOne({ _id: ownerUser._id }).catch(() => {}); }
  if (server) await new Promise((resolve) => server.close(resolve));
  await mongoose.disconnect().catch(() => {});
}
