import { AiCreditAccount } from '../models/AiCreditAccount.js';
import { AiCreditLedger } from '../models/AiCreditLedger.js';
import { env } from '../config/env.js';

export class CreditError extends Error { constructor(code, message) { super(message); this.code = code; } }
function monthKey(date = new Date()) { return date.toISOString().slice(0, 7); }
function renewalAt(date = new Date()) { return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1)); }
function allowanceFor(plan) { return plan === 'plus' ? env.plusMonthlyAiCredits : ['premium', 'pro'].includes(plan) ? env.premiumMonthlyAiCredits : env.freeMonthlyAiCredits; }
async function allocationLedger(userId, key, amount) { try { await AiCreditLedger.create({ user: userId, type: 'allocation', amount, monthKey: key, requestId: `allocation:${String(userId)}:${key}`, reason: 'Monthly AI credit allocation' }); } catch (error) { if (error?.code !== 11000) throw error; } }
export async function ensureCreditAccount(userId, plan = 'free') {
  const now = new Date(); const key = monthKey(now); const allowance = allowanceFor(plan); let account = await AiCreditAccount.findOne({ user: userId });
  if (!account) { try { account = await AiCreditAccount.create({ user: userId, monthKey: key, balance: allowance, allowance, used: 0, renewalAt: renewalAt(now) }); await allocationLedger(userId, key, allowance); } catch (error) { if (error?.code !== 11000) throw error; account = await AiCreditAccount.findOne({ user: userId }); } }
  if (account && account.monthKey !== key) { const updated = await AiCreditAccount.findOneAndUpdate({ user: userId, monthKey: { $ne: key } }, { $set: { monthKey: key, balance: allowance, allowance, used: 0, renewalAt: renewalAt(now) } }, { new: true }); if (updated) { account = updated; await allocationLedger(userId, key, allowance); } else account = await AiCreditAccount.findOne({ user: userId }); }
  if (account && account.allowance !== allowance) account = await AiCreditAccount.findOneAndUpdate({ user: userId }, { $set: { allowance, balance: Math.max(0, allowance - account.used) } }, { new: true });
  return account;
}
export async function getCreditSnapshot(userId, plan = 'free') { const account = await ensureCreditAccount(userId, plan); return { balance: account.balance, allowance: account.allowance, used: account.used, renewalAt: account.renewalAt, monthKey: account.monthKey }; }
export async function chargeCredits(userId, plan, amount = 1, requestId) {
  const account = await ensureCreditAccount(userId, plan); const existing = await AiCreditLedger.findOne({ requestId, type: 'deduction' }).lean(); if (existing) return { charged: true, ledger: existing, account };
  const updated = await AiCreditAccount.findOneAndUpdate({ user: userId, monthKey: account.monthKey, balance: { $gte: amount } }, { $inc: { balance: -amount, used: amount } }, { new: true });
  if (!updated) throw new CreditError('AI_CREDITS_EXHAUSTED', `Your ${plan} plan has no AI credits remaining until the next renewal.`);
  try { const ledger = await AiCreditLedger.create({ user: userId, type: 'deduction', amount, monthKey: updated.monthKey, requestId, reason: 'AI conversation request' }); return { charged: true, ledger, account: updated }; } catch (error) { await AiCreditAccount.updateOne({ user: userId }, { $inc: { balance: amount, used: -amount } }); if (error?.code === 11000) return { charged: true, ledger: await AiCreditLedger.findOne({ requestId }), account: await AiCreditAccount.findOne({ user: userId }) }; throw error; }
}
export async function refundCredits(userId, amount, requestId) { const refundRequest = `refund:${requestId}`; const account = await AiCreditAccount.findOne({ user: userId }); if (!account) return; try { await AiCreditLedger.create({ user: userId, type: 'refund', amount, monthKey: account.monthKey, requestId: refundRequest, reason: 'Refund for failed AI request' }); } catch (error) { if (error?.code === 11000) return; throw error; } await AiCreditAccount.updateOne({ user: userId }, { $inc: { balance: amount, used: -amount } }); }
