export function normalizeEmail(email) { return String(email || '').trim().toLowerCase(); }
export function validateEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
export function validatePassword(password) { return typeof password === 'string' && password.length >= 10 && password.length <= 128 && /[A-Za-z]/.test(password) && /\d/.test(password); }
export function cleanString(value, max = 120) { return typeof value === 'string' ? value.trim().slice(0, max) : ''; }
