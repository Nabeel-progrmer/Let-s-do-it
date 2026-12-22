import crypto from 'node:crypto';
import { env } from '../config/env.js';

export class PaymentProviderError extends Error { constructor(code, message) { super(message); this.code = code; } }
export function paymentState() { return { enabled: env.paymentsEnabled, provider: env.paymentProvider || null, currency: env.paymentCurrency, ready: env.paymentsEnabled && Boolean(env.paymentProvider) }; }
export function getPaymentProvider() { if (!env.paymentsEnabled || !env.paymentProvider) throw new PaymentProviderError('PAYMENTS_NOT_CONFIGURED', 'Checkout is not enabled. No payment was attempted.'); throw new PaymentProviderError('PAYMENT_PROVIDER_UNAVAILABLE', 'The selected payment provider has not been approved and integrated.'); }
export async function createCheckoutSession() { getPaymentProvider(); }
export function verifyProviderSignature(rawBody, signature, secret) { if (!rawBody || !signature || !secret) return false; const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex'); const supplied = Buffer.from(String(signature)); const generated = Buffer.from(expected); return supplied.length === generated.length && crypto.timingSafeEqual(generated, supplied); }
