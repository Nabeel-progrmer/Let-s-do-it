import assert from 'node:assert/strict';
import { formatCurrency, formatDate, formatDateTime, isRtl, normalizeLocale, translate } from '../src/lib/i18n.js';

assert.equal(normalizeLocale('ur'), 'ur');
assert.equal(normalizeLocale('fr'), 'en');
assert.equal(isRtl('ur'), true);
assert.equal(isRtl('en'), false);
assert.equal(translate('ur', 'language'), 'زبان');
assert.equal(translate('ur', 'missing-key'), 'missing-key');
assert.match(formatCurrency(123456, 'PKR', 'en'), /1,23[45]/);
assert.match(formatCurrency(123456, 'JPY', 'en'), /123,456/);
assert.match(formatCurrency(123456, 'EUR', 'en'), /1,234/);
assert.match(formatCurrency(123456, 'GBP', 'en'), /1,234/);
assert.equal(formatDate('2024-03-10T07:30:00Z', 'en', 'America/New_York'), 'Mar 10, 2024');
assert.match(formatDateTime('2024-03-10T07:30:00Z', 'en', 'America/New_York'), /Mar 10, 2024/);
console.log('i18n logic: 12 assertions passed');
