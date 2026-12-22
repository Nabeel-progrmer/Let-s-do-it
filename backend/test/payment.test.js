import test from 'node:test';
import assert from 'node:assert/strict';
import { getPaymentProvider, paymentState, PaymentProviderError, verifyProviderSignature } from '../src/services/paymentProvider.js';
import { PLAN_DEFINITIONS } from '../src/services/entitlementService.js';
test('payments remain disabled and cannot create a provider session by default', () => { assert.equal(paymentState().enabled, false); assert.equal(paymentState().ready, false); assert.throws(() => getPaymentProvider(), (error) => error instanceof PaymentProviderError && error.code === 'PAYMENTS_NOT_CONFIGURED'); });
test('payment plan amount and currency are server-defined', () => { assert.equal(PLAN_DEFINITIONS.premium.priceMinor, 500); assert.equal(PLAN_DEFINITIONS.premium.currency, 'USD'); assert.equal(PLAN_DEFINITIONS.free.priceMinor, 0); });
test('provider signature helper rejects missing or invalid values', () => { assert.equal(verifyProviderSignature(Buffer.from('payload'), '', 'secret'), false); assert.equal(verifyProviderSignature(Buffer.from('payload'), 'invalid', 'secret'), false); });
