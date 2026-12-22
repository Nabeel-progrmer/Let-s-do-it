import test from 'node:test';
import assert from 'node:assert/strict';
import { mapEmbedUrl, routeBetween, validCoordinates } from '../src/services/liveIntelligence.js';

test('live intelligence validates coordinates and creates trusted map embeds', async () => {
  assert.equal(validCoordinates({ latitude: 35.68, longitude: 139.76 }), true);
  assert.equal(validCoordinates({ latitude: 95, longitude: 1 }), false);
  assert.match(mapEmbedUrl({ latitude: 35.68, longitude: 139.76 }), /^https:\/\/www\.openstreetmap\.org\/export\/embed\.html\?/);
  assert.equal(mapEmbedUrl({ latitude: 95, longitude: 1 }), null);
});

test('routing is explicit when not enabled', async () => {
  const result = await routeBetween({ latitude: 35.68, longitude: 139.76 }, { latitude: 35.69, longitude: 139.77 });
  assert.equal(result.available, false);
  assert.equal(result.reason, 'ROUTING_NOT_CONFIGURED');
});
