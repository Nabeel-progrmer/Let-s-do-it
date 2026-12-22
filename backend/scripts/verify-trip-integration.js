import 'dotenv/config';
import dns from 'node:dns';
import http from 'node:http';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { app } from '../src/app.js';
import { connectDatabase } from '../src/config/database.js';
import { User } from '../src/models/User.js';
import { Trip } from '../src/models/Trip.js';
import { RefreshSession } from '../src/models/RefreshSession.js';
import { signAccessToken as issueAccessToken } from '../src/utils/auth.js';

dns.setServers(['1.1.1.1']);
const stamp = Date.now();
const emails = [`mp05-a-${stamp}@invalid.test`, `mp05-b-${stamp}@invalid.test`];
let server; let users = [];
async function request(base, path, options = {}) { const response = await fetch(`${base}${path}`, { ...options, headers: { 'content-type': 'application/json', ...options.headers } }); const body = await response.json(); return { status: response.status, body }; }
try {
  if (!await connectDatabase()) throw new Error('database connection failed');
  users = await User.create(emails.map((email) => ({ fullName: 'MP-05 probe', email, passwordHash: bcrypt.hashSync('ProbeOnly12345', 4), termsAcceptedAt: new Date(), privacyAcceptedAt: new Date() })));
  server = http.createServer(app); await new Promise((resolve) => server.listen(0, resolve)); const base = `http://127.0.0.1:${server.address().port}/api`;
  const cookie = (user) => `wayfarer_access=${issueAccessToken(user._id, new mongoose.Types.ObjectId())}; wayfarer_csrf=probe-csrf`;
  const auth = (user, csrf = false) => ({ Cookie: cookie(user), ...(csrf ? { 'x-csrf-token': 'probe-csrf' } : {}) });
  const create = await request(base, '/trips', { method: 'POST', headers: auth(users[0], true), body: JSON.stringify({ title: 'MP-05 integration probe', destinationIds: ['banff-canada', 'kyoto-japan'], startDate: '2030-05-01', endDate: '2030-05-03', travellerCount: 2, itinerary: [{ dayNumber: 1, date: '2030-05-01', activities: [{ title: 'Walk', destinationId: 'banff-canada', order: 0 }] }] }) });
  if (create.status !== 201) throw new Error(`create returned ${create.status}`); const id = create.body.data.trip._id;
  const denied = await request(base, `/trips/${id}` , { headers: auth(users[1]) }); if (denied.status !== 404) throw new Error(`ownership check returned ${denied.status}`);
  const read = await request(base, `/trips/${id}`, { headers: auth(users[0]) }); if (read.status !== 200) throw new Error(`read returned ${read.status}`);
  const update = await request(base, `/trips/${id}`, { method: 'PUT', headers: auth(users[0], true), body: JSON.stringify({ ...read.body.data.trip, title: 'MP-05 updated', startDate: '2030-05-01', endDate: '2030-05-03', itinerary: [{ dayNumber: 1, date: '2030-05-01', activities: [{ title: 'Walk', destinationId: 'banff-canada', order: 0 }, { title: 'Museum', destinationId: 'kyoto-japan', startTime: '10:00', endTime: '11:00', order: 1 }] }] }) }); if (update.status !== 200) throw new Error(`update returned ${update.status}`);
  const duplicate = await request(base, `/trips/${id}/duplicate`, { method: 'POST', headers: auth(users[0], true), body: '{}' }); if (duplicate.status !== 201) throw new Error(`duplicate returned ${duplicate.status}`);
  const deleted = await request(base, `/trips/${id}`, { method: 'DELETE', headers: auth(users[0], true), body: '{}' }); if (deleted.status !== 200) throw new Error(`delete returned ${deleted.status}`);
  await Trip.deleteOne({ _id: duplicate.body.data.trip._id });
  console.log(JSON.stringify({ connected: true, apiCrud: true, ownershipIsolation: true, duplicate: true, delete: true }));
} finally {
  if (users.length) { await Trip.deleteMany({ owner: { $in: users.map((user) => user._id) } }).catch(() => {}); await RefreshSession.deleteMany({ user: { $in: users.map((user) => user._id) } }).catch(() => {}); await User.deleteMany({ _id: { $in: users.map((user) => user._id) } }).catch(() => {}); }
  if (server) await new Promise((resolve) => server.close(resolve)); await mongoose.disconnect().catch(() => {});
}
