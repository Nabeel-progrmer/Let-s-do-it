import { orchestrate } from './aiOrchestrator.js';
export class AiProviderError extends Error { constructor(code, message) { super(message); this.code = code; } }
export async function generateAnswer(messages, options = {}) { try { const result = await orchestrate(messages, options); return result.content; } catch (error) { throw new AiProviderError(error.code || error.category || 'AI_PROVIDER_ERROR', error.message || 'The AI request could not be completed.'); } }
