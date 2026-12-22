import test from 'node:test';
import assert from 'node:assert/strict';
import { startGoogle, googleCallback } from '../src/controllers/googleController.js';

function response() { return { statusCode: 200, body: null, status(value) { this.statusCode = value; return this; }, json(value) { this.body = value; return this; } }; }
test('Google Login initiation is temporarily disabled', () => { const res = response(); startGoogle({}, res); assert.equal(res.statusCode, 503); assert.equal(res.body.error.code, 'GOOGLE_LOGIN_DISABLED'); });
test('Google OAuth callback cannot authenticate while disabled', async () => { const res = response(); await googleCallback({ query: {}, cookies: {} }, res); assert.equal(res.statusCode, 503); assert.equal(res.body.error.code, 'GOOGLE_LOGIN_DISABLED'); });
