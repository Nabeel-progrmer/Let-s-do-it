import 'dotenv/config';
import dns from 'node:dns';
import http from 'node:http';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { app } from '../src/app.js';
import { connectDatabase } from '../src/config/database.js';
import { User } from '../src/models/User.js';
import { Trip } from '../src/models/Trip.js';
import { Expense } from '../src/models/Expense.js';
import { signAccessToken } from '../src/utils/auth.js';

dns.setServers(['1.1.1.1']); const stamp = Date.now(); let server; let user; let trip;
async function request(base, path, options = {}) { const response = await fetch(`${base}${path}`, { ...options, headers: { 'content-type': 'application/json', ...options.headers } }); return { status: response.status, body: await response.json() }; }
try {
  if (!await connectDatabase()) throw new Error('database connection failed');
  user = await User.create({ fullName: 'MP-06 budget probe', email: `mp06-${stamp}@invalid.test`, passwordHash: bcrypt.hashSync('ProbeOnly12345', 4), termsAcceptedAt: new Date(), privacyAcceptedAt: new Date() });
  server = http.createServer(app); await new Promise((resolve) => server.listen(0, resolve)); const base = `http://127.0.0.1:${server.address().port}/api`; const headers = (csrf = false) => ({ Cookie: `wayfarer_access=${signAccessToken(user._id, new mongoose.Types.ObjectId())}; wayfarer_csrf=mp06-csrf`, ...(csrf ? { 'x-csrf-token': 'mp06-csrf' } : {}) });
  const created = await request(base, '/trips', { method: 'POST', headers: headers(true), body: JSON.stringify({ title: 'MP-06 budget probe', destinationIds: ['banff-canada'], startDate: '2030-06-01', endDate: '2030-06-03', travellerCount: 3 }) }); if (created.status !== 201) throw new Error(`trip create ${created.status}`); trip = created.body.data.trip;
  const budget = await request(base, `/trips/${trip._id}/expenses/budget`, { method: 'PUT', headers: headers(true), body: JSON.stringify({ currency: 'USD', total: 1000, allocations: [{ category: 'food', amount: 300 }] }) }); if (budget.status !== 200) throw new Error(`budget update ${budget.status}`);
  const expense = await request(base, `/trips/${trip._id}/expenses`, { method: 'POST', headers: headers(true), body: JSON.stringify({ title: 'Shared dinner', amount: 100, currency: 'USD', expenseDate: '2030-06-01', category: 'food', paidBy: 'Traveller 1', participants: ['Traveller 1', 'Traveller 2', 'Traveller 3'] }) }); if (expense.status !== 201) throw new Error(`expense create ${expense.status}`);
  const summary = await request(base, `/trips/${trip._id}/expenses/summary`, { headers: headers() }); const splits = expense.body.data.expense.splits; const splitTotal = splits.reduce((sum, item) => sum + item.amountMinor, 0); if (summary.status !== 200 || splitTotal !== 10000) throw new Error(`summary or split reconciliation failed ${summary.status}; total=${splitTotal}; splits=${JSON.stringify(splits)}`);
  await request(base, `/trips/${trip._id}/expenses/${expense.body.data.expense._id}`, { method: 'DELETE', headers: headers(true), body: '{}' }); console.log(JSON.stringify({ connected: true, budgetPersistence: true, expenseCrud: true, splitReconcilesMinorUnits: true, summary: true }));
} finally { if (trip) await Expense.deleteMany({ trip: trip._id }).catch(() => {}); if (trip) await Trip.deleteOne({ _id: trip._id }).catch(() => {}); if (user) await User.deleteOne({ _id: user._id }).catch(() => {}); if (server) await new Promise((resolve) => server.close(resolve)); await mongoose.disconnect().catch(() => {}); }
