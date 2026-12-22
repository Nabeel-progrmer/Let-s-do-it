import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanForExport } from '../src/services/accountDataService.js';
import { app } from '../src/app.js';

test('account export removes credential and secret fields recursively', () => {
  const result = cleanForExport({ email: 'person@example.com', passwordHash: 'secret', nested: { tokenHash: 'secret', safe: true }, list: [{ authorization: 'secret', value: 1 }] });
  assert.deepEqual(result, { email: 'person@example.com', nested: { safe: true }, list: [{ value: 1 }] });
});

test('liveness health endpoint is public and does not expose configuration values', async () => {
  const server = app.listen(0);
  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/api/health/live`);
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.data.status, 'alive');
    assert.equal(Object.hasOwn(body.data, 'database'), false);
    assert.equal(JSON.stringify(body).includes('mongodb'), false);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('readiness reports unavailable dependencies without leaking connection details', async () => {
  const server = app.listen(0);
  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/api/health/ready`);
    const body = await response.json();
    assert.equal(response.status, 503);
    assert.equal(body.data.dependencies.database, 'unavailable');
    assert.equal(JSON.stringify(body).includes('mongodb'), false);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
