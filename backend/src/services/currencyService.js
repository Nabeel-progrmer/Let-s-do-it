import { validCurrency } from '../utils/money.js';

const endpoint = 'https://api.frankfurter.app/latest';
const cache = new Map();
const cacheDurationMs = 6 * 60 * 60 * 1000;

export async function getRate(from, to) {
  if (!validCurrency(from) || !validCurrency(to)) return { available: false, reason: 'UNSUPPORTED_CURRENCY' };
  if (from === to) return { available: true, rate: 1, source: 'same currency', fetchedAt: new Date().toISOString(), stale: false };
  const key = `${from}:${to}`; const cached = cache.get(key);
  if (cached && Date.now() - cached.fetchedAtMs < cacheDurationMs) return { ...cached, fetchedAt: new Date(cached.fetchedAtMs).toISOString(), stale: false };
  try {
    const response = await fetch(`${endpoint}?from=${from}&to=${to}`, { signal: AbortSignal.timeout(5000), headers: { accept: 'application/json' } });
    if (!response.ok) throw new Error(`provider returned ${response.status}`);
    const body = await response.json(); const rate = Number(body.rates?.[to]);
    if (!Number.isFinite(rate) || rate <= 0) throw new Error('provider returned no usable rate');
    const item = { available: true, rate, source: 'Frankfurter / ECB reference rates', fetchedAtMs: Date.now() }; cache.set(key, item); return { ...item, fetchedAt: new Date(item.fetchedAtMs).toISOString(), stale: false };
  } catch (error) {
    if (cached) return { available: true, rate: cached.rate, source: cached.source, fetchedAt: new Date(cached.fetchedAtMs).toISOString(), stale: true, warning: 'The provider is unavailable; this cached rate may be outdated.' };
    return { available: false, reason: 'RATE_UNAVAILABLE', message: 'A verified exchange rate is not currently available.' };
  }
}
