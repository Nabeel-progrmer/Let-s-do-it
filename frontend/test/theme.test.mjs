import assert from 'node:assert/strict';
import { normalizeTheme, resolveTheme } from '../src/lib/theme.js';
assert.equal(normalizeTheme('day'), 'light');
assert.equal(normalizeTheme('night'), 'dark');
assert.equal(normalizeTheme('unknown'), 'system');
assert.equal(resolveTheme('system', true), 'dark');
assert.equal(resolveTheme('system', false), 'light');
assert.equal(resolveTheme('dark', false), 'dark');
console.log('theme logic: 6 assertions passed');
