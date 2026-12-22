import crypto from 'node:crypto';
export function createToken(bytes = 32) { return crypto.randomBytes(bytes).toString('hex'); }
export function hashToken(value) { return crypto.createHash('sha256').update(value).digest('hex'); }
export function safeEqual(left, right) { const a = Buffer.from(left || ''); const b = Buffer.from(right || ''); return a.length === b.length && crypto.timingSafeEqual(a, b); }
