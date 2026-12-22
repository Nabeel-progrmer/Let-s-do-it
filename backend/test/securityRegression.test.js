import test from 'node:test';
import assert from 'node:assert/strict';
import { requestId } from '../src/middleware/requestId.js';

function run(value) { const headers = {}; let proceeded = false; requestId({ get: () => value, }, { setHeader: (key, headerValue) => { headers[key] = headerValue; } }, () => { proceeded = true; }); return { headers, proceeded }; }

test('request correlation accepts safe supplied identifiers', () => { const result = run('integration-test-123'); assert.equal(result.proceeded, true); assert.equal(result.headers['x-request-id'], 'integration-test-123'); });
test('request correlation replaces malformed identifiers', () => { const result = run('bad id with spaces'); assert.equal(result.proceeded, true); assert.match(result.headers['x-request-id'], /^[0-9a-f-]{36}$/); });
