import crypto from 'node:crypto';
export function requestId(req, res, next) { const supplied = String(req.get('x-request-id') || ''); const id = /^[A-Za-z0-9._:-]{8,100}$/.test(supplied) ? supplied : crypto.randomUUID(); req.requestId = id; res.setHeader('x-request-id', id); next(); }
