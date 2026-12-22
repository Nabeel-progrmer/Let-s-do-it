import test from 'node:test';
import assert from 'node:assert/strict';
import { eligibleAchievements, passportSummary } from '../src/services/passportService.js';
test('passport achievements use explicit visits only', () => {
  const visits = [
    { destinationId: 'one', country: 'A', city: 'One', region: 'coast' },
    { destinationId: 'two', country: 'B', city: 'Two', region: 'mountain' },
    { destinationId: 'three', country: 'C', city: 'Three', region: 'city' }
  ];
  const keys = eligibleAchievements(visits).map((item) => item.key);
  assert.equal(keys.includes('first-journey'), true);
  assert.equal(keys.includes('multi-country'), true);
  assert.equal(keys.includes('coastal-explorer'), true);
  assert.deepEqual(passportSummary(visits), { totalVisits: 3, destinations: 3, countries: 3, cities: 3 });
});
