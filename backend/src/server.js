import { app } from './app.js';
import { env } from './config/env.js';
import { connectDatabase } from './config/database.js';
await connectDatabase();
const server = app.listen(env.port, () => console.log(`API listening on http://localhost:${env.port}`));
async function shutdown(signal) { console.log(`[server] ${signal} received; shutting down.`); server.close(() => process.exit(0)); setTimeout(() => process.exit(1), 10000).unref(); }
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
