import { env } from '../config/env.js';

export class ProviderConfigError extends Error { constructor(code, message) { super(message); this.code = code; } }
const known = ['openai', 'groq', 'gemini', 'openrouter', 'ollama'];
const openAiCompatible = {
  openai: { endpoint: 'https://api.openai.com/v1', key: () => env.openAiApiKey, model: () => env.openAiModel },
  groq: { endpoint: 'https://api.groq.com/openai/v1', key: () => env.groqApiKey, model: () => env.groqModel },
  openrouter: { endpoint: 'https://openrouter.ai/api/v1', key: () => env.openRouterApiKey, model: () => env.openRouterModel }
};
function remoteUrl(value) { try { const url = new URL(value); const host = url.hostname.toLowerCase(); const privateHost = ['localhost', '127.0.0.1', '0.0.0.0', '::1', '169.254.169.254'].includes(host) || /^10\./.test(host) || /^192\.168\./.test(host) || /^172\.(1[6-9]|2\d|3[01])\./.test(host); if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || privateHost) return null; return url.toString().replace(/\/$/, ''); } catch { return null; } }
export function providerNames() { return known; }
export function configuredProviders() { if (!env.aiEnabled) return []; return known.filter((name) => { if (name === 'gemini') return Boolean(env.geminiApiKey); if (name === 'ollama') return Boolean(remoteUrl(env.ollamaBaseUrl) && env.ollamaModel); return Boolean(openAiCompatible[name]?.key()); }); }
export function getProviderConfig(name = env.aiProvider) { if (!env.aiEnabled) throw new ProviderConfigError('AI_DISABLED', 'AI is disabled.'); if (!known.includes(name)) throw new ProviderConfigError('UNSUPPORTED_PROVIDER', 'The requested AI provider is not supported.'); if (!configuredProviders().includes(name)) throw new ProviderConfigError('PROVIDER_UNAVAILABLE', 'The requested AI provider is not configured or available.'); if (name === 'gemini') return { name, model: env.geminiModel, apiKey: env.geminiApiKey, endpoint: 'https://generativelanguage.googleapis.com/v1beta' }; if (name === 'ollama') return { name, model: env.ollamaModel, endpoint: remoteUrl(env.ollamaBaseUrl) }; return { name, model: openAiCompatible[name].model(), apiKey: openAiCompatible[name].key(), endpoint: openAiCompatible[name].endpoint };
}
