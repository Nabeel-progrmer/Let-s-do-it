import test from 'node:test';
import assert from 'node:assert/strict';
import { validateEmail, validatePassword, normalizeEmail } from '../src/utils/validation.js';
import { createToken, hashToken, safeEqual } from '../src/utils/crypto.js';
import { sanitizeTravelDna, scoreDestinations } from '../src/services/personalizationService.js';
import { listDestinations, getDestination, compareDestinations } from '../src/services/destinationProvider.js';
import { recommendDestinations } from '../src/services/destinationPersonalization.js';

test('normalizes and validates registration email', () => { assert.equal(normalizeEmail('  USER@Example.COM '), 'user@example.com'); assert.equal(validateEmail('user@example.com'), true); assert.equal(validateEmail('not-an-email'), false); });
test('requires a reasonable password', () => { assert.equal(validatePassword('short1'), false); assert.equal(validatePassword('long-enough1'), true); assert.equal(validatePassword('onlyletterslong'), false); });
test('token hashes are one-way comparisons and random', () => { const first = createToken(); const second = createToken(); assert.notEqual(first, second); assert.notEqual(hashToken(first), first); assert.equal(safeEqual(hashToken(first), hashToken(first)), true); assert.equal(safeEqual(hashToken(first), hashToken(second)), false); });
test('Travel DNA accepts explicit options and produces explainable deterministic matches', () => { const dna = sanitizeTravelDna({ interests: ['mountains', 'adventure'], budgetPreference: 'budget', preferredEnvironments: ['mountains'] }); const results = scoreDestinations({ ...dna, personalizationEnabled: true }); assert.equal(results[0].id, 'sample-alps'); assert.match(results[0].explanation, /mountains/); assert.deepEqual(scoreDestinations({ ...dna, personalizationEnabled: false }), []); });
test('destination discovery filters and paginates curated data', () => { const result = listDestinations({ query: 'mountain', page: 1, pageSize: 1 }); assert.equal(result.items.length, 1); assert.equal(result.items[0].name, 'Banff'); assert.ok(result.total >= 2); assert.equal(getDestination('kyoto-japan').country, 'Japan'); assert.equal(compareDestinations(['kyoto-japan', 'missing']).length, 1); });
test('destination recommendations are explainable and respect opt-out', () => { const results = recommendDestinations({ interests: ['mountains'], preferredEnvironments: ['mountains'], budgetPreference: 'premium', personalizationEnabled: true }); assert.equal(results[0].name, 'Banff'); assert.match(results[0].explanation, /mountains/); assert.deepEqual(recommendDestinations({ personalizationEnabled: false }), []); });
