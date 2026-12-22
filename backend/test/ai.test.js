import test from 'node:test';
import assert from 'node:assert/strict';
import { AiProviderError, generateAnswer } from '../src/services/aiProvider.js';
import { buildTravelContext, runTravelTool } from '../src/services/aiTools.js';
import { env } from '../src/config/env.js';
import { providerNames, getProviderConfig } from '../src/services/providerRegistry.js';
import { analyzeTripBudget, analyzeTripPlan } from '../src/services/travelAnalysis.js';
import { classifyTravelIntent } from '../src/services/travelIntent.js';

test('AI provider is honest when not configured', async () => {
  if (env.aiConfigured) return;
  try { await generateAnswer([{ role: 'user', content: 'hello' }]); assert.fail('expected unavailable provider'); } catch (error) { assert.ok(error instanceof AiProviderError); assert.equal(error.code, 'AI_DISABLED'); }
});

test('unregistered travel tools are rejected', async () => {
  await assert.rejects(() => runTravelTool('delete_trip', {}, { _id: 'user' }), /not registered/);
});

test('safety assistant tools are read-only and source-backed', async () => {
  const result = await runTravelTool('get_safety_emergency', { countryCode: 'PK' }, { _id: 'user' });
  assert.equal(result.entries[0].status, 'verified');
  const alerts = await runTravelTool('get_safety_alerts', {}, { _id: 'user' });
  assert.equal(alerts.available, false);
});

test('personalization opt-out excludes Travel DNA from context', async () => {
  const context = await buildTravelContext({ _id: 'user', travelDna: { personalizationEnabled: false, interests: ['mountains'] } }, 'what do I prefer?');
  assert.equal(JSON.parse(context).travelDna, undefined);
});

test('provider registry is allowlisted and disabled by default', () => {
  assert.deepEqual(providerNames(), ['openai', 'groq', 'gemini', 'openrouter', 'ollama']);
  if (!env.aiEnabled) assert.throws(() => getProviderConfig('openai'), /disabled/i);
  assert.throws(() => getProviderConfig('arbitrary-endpoint'), /disabled|not supported/i);
});

test('travel intent classification and deterministic plan analysis are explicit', () => {
  assert.equal(classifyTravelIntent('Can I afford this itinerary?').primary, 'budget_analysis');
  const analysis = analyzeTripPlan({ startDate: '2030-05-01', endDate: '2030-05-02', itinerary: [{ dayNumber: 1, date: '2030-05-01', activities: [{ title: 'Museum', startTime: '09:00', endTime: '11:00' }, { title: 'Lunch', startTime: '10:30', endTime: '12:00' }] }] });
  assert.equal(analysis.status, 'needs_review');
  assert.ok(analysis.issues.some((issue) => issue.includes('overlap')));
});

test('deterministic budget analysis excludes foreign currencies without guessing', () => {
  const analysis = analyzeTripBudget({ budget: { currency: 'USD', totalMinor: 10000 } }, [{ amountMinor: 2500, currency: 'USD', category: 'food' }, { amountMinor: 3000, currency: 'EUR', category: 'transportation' }]);
  assert.equal(analysis.actualMinor, 2500);
  assert.equal(analysis.complete, false);
  assert.deepEqual(analysis.foreignCurrencies, ['EUR']);
  assert.equal(analysis.overBudget, false);
});
