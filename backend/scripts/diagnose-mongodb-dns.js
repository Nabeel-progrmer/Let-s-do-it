import dns from 'node:dns';
import { promises as dnsPromises } from 'node:dns';
import { URL } from 'node:url';
import 'dotenv/config';

const uri = process.env.MONGODB_URI || '';

function safeConnectionTarget(connectionString) {
  if (!connectionString) return { configured: false };

  try {
    const parsed = new URL(connectionString);
    return {
      configured: true,
      protocol: parsed.protocol,
      hostname: parsed.hostname,
      port: parsed.port || '(default)',
      usesSrv: parsed.protocol === 'mongodb+srv:'
    };
  } catch {
    return { configured: true, invalid: true };
  }
}

async function attempt(label, operation) {
  try {
    return { label, ok: true, result: await operation() };
  } catch (error) {
    return {
      label,
      ok: false,
      error: { code: error.code, syscall: error.syscall, message: error.message }
    };
  }
}

const target = safeConnectionTarget(uri);
const output = {
  node: process.version,
  resolverServers: dns.getServers(),
  target
};

if (target.configured && !target.invalid && target.usesSrv) {
  const srvName = `_mongodb._tcp.${target.hostname}`;
  output.defaultResolver = await attempt('resolveSrv', () => dnsPromises.resolveSrv(srvName));

  for (const server of ['1.1.1.1', '8.8.8.8']) {
    dns.setServers([server]);
    output[`resolver_${server.replaceAll('.', '_')}`] = await attempt(
      `resolveSrv via ${server}`,
      () => dnsPromises.resolveSrv(srvName)
    );
  }
} else if (target.configured && target.invalid) {
  output.error = 'MONGODB_URI is not a valid MongoDB connection string.';
} else {
  output.error = 'MONGODB_URI is not configured.';
}

console.log(JSON.stringify(output, null, 2));
