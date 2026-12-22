import test from 'node:test';
import assert from 'node:assert/strict';
import { listDestinations } from '../src/services/destinationProvider.js';

test('destination pagination normalizes invalid numeric input', () => {
  const result = listDestinations({ page: 'not-a-number', pageSize: 'also-not-a-number' });
  assert.equal(result.page, 1);
  assert.equal(result.pageSize, 8);
  assert.ok(result.items.length > 0);
});

test('destination page size is bounded without hiding catalog records', () => {
  const result = listDestinations({ page: 1, pageSize: 999 });
  assert.equal(result.pageSize, 20);
  assert.ok(result.total >= 15);
});

test('Pakistan destination profiles are part of the global catalog with source attribution', () => {
  const result = listDestinations({ country: 'Pakistan', pageSize: 20 });
  assert.ok(result.total >= 7);
  assert.ok(result.items.every((item) => item.country === 'Pakistan' && item.source?.name && item.source?.lastUpdated));
});
