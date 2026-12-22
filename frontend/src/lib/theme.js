export function normalizeTheme(value) { if (value === 'day') return 'light'; if (value === 'night') return 'dark'; return ['light', 'dark', 'system'].includes(value) ? value : 'system'; }
export function resolveTheme(mode, prefersDark) { const normalized = normalizeTheme(mode); return normalized === 'system' ? (prefersDark ? 'dark' : 'light') : normalized; }
