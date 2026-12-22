import test from 'node:test';
import assert from 'node:assert/strict';
import { emergencyFor, unavailableDirectory, alerts } from '../src/services/safetyIntelligence.js';

test('safety catalog returns source-backed verified emergency entries', () => {
  const result = emergencyFor('GB');
  assert.equal(result.available, true);
  assert.equal(result.entries[0].status, 'verified');
  assert.match(result.entries[0].source.url, /^https:\/\//);
});

test('safety catalog does not invent unsupported numbers or diplomatic contacts', () => {
  const result = emergencyFor('AU');
  assert.equal(result.available, false);
  assert.equal(unavailableDirectory('PK', 'embassy').available, false);
  assert.equal(alerts().available, false);
});

test('invalid country selection is rejected by the catalog', () => {
  assert.equal(emergencyFor('ZZ'), null);
});
