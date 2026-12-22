import mongoose from 'mongoose';
import dns from 'node:dns';
import { env } from './env.js';

let connectionState = 'disconnected';
export async function connectDatabase() {
  if (!env.mongoUri) { console.warn('[database] MONGODB_URI is not configured; authentication is unavailable.'); return false; }
  try {
    if (env.mongoUri.startsWith('mongodb+srv://')) {
      const servers = env.mongoDnsServers.split(',').map((server) => server.trim()).filter(Boolean);
      if (servers.length) dns.setServers(servers);
    }
    await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 8000 }); connectionState = 'connected'; console.log('[database] connected'); return true;
  }
  catch (error) { connectionState = 'error'; console.error(`[database] connection failed: ${error.message}`); return false; }
}
export function isDatabaseReady() { return connectionState === 'connected' && mongoose.connection.readyState === 1; }
