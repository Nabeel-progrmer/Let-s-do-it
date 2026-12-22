import 'dotenv/config';
const port = Number(process.env.PORT || 4000);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be a valid port number.');
const nodeEnv = process.env.NODE_ENV || 'development';
const frontendUrl = process.env.FRONTEND_URL || process.env.FRONTEND_ORIGIN || 'http://localhost:3000';
const accessSecret = process.env.JWT_ACCESS_SECRET || '';
const refreshSecret = process.env.JWT_REFRESH_SECRET || '';
if (nodeEnv === 'production' && (accessSecret.length < 32 || refreshSecret.length < 32)) throw new Error('JWT secrets of at least 32 characters are required in production.');
if (nodeEnv === 'production' && !/^https:\/\//i.test(frontendUrl)) throw new Error('FRONTEND_URL must use HTTPS in production.');
if (nodeEnv === 'production' && !process.env.MONGODB_URI) throw new Error('MONGODB_URI is required in production.');
export const env = {
  port, nodeEnv, frontendUrl, accessSecret, refreshSecret, appVersion: process.env.APP_VERSION || '0.1.0',
  mongoUri: process.env.MONGODB_URI || '', cookieDomain: process.env.COOKIE_DOMAIN || undefined,
  mongoDnsServers: process.env.MONGODB_DNS_SERVERS || '1.1.1.1,8.8.8.8',
  emailProvider: process.env.EMAIL_PROVIDER || 'disabled', emailFrom: process.env.EMAIL_FROM || '',
  googleClientId: process.env.GOOGLE_CLIENT_ID || '', googleClientSecret: process.env.GOOGLE_CLIENT_SECRET || '', googleCallbackUrl: process.env.GOOGLE_CALLBACK_URL || '',
  allowDevEmailPreview: process.env.ALLOW_DEV_EMAIL_PREVIEW === 'true',
  aiEnabled: process.env.AI_ENABLED === 'true', aiProvider: process.env.AI_PROVIDER || '', aiApiKey: process.env.AI_API_KEY || '', aiModel: process.env.AI_MODEL || '', aiBaseUrl: process.env.AI_BASE_URL || '', aiTimeoutMs: Number(process.env.AI_REQUEST_TIMEOUT_MS || 20000), aiMaxOutputTokens: Number(process.env.AI_MAX_OUTPUT_TOKENS || 900),
  openAiApiKey: process.env.OPENAI_API_KEY || '', openAiModel: process.env.OPENAI_MODEL || 'gpt-4o-mini', groqApiKey: process.env.GROQ_API_KEY || '', groqModel: process.env.GROQ_MODEL || 'llama-3.1-8b-instant', geminiApiKey: process.env.GEMINI_API_KEY || '', geminiModel: process.env.GEMINI_MODEL || 'gemini-2.0-flash', openRouterApiKey: process.env.OPENROUTER_API_KEY || '', openRouterModel: process.env.OPENROUTER_MODEL || 'openai/gpt-4o-mini', ollamaBaseUrl: process.env.OLLAMA_BASE_URL || '', ollamaModel: process.env.OLLAMA_MODEL || '',
  aiConfigured: process.env.AI_ENABLED === 'true' && Boolean(process.env.AI_PROVIDER),
  weatherEnabled: process.env.WEATHER_ENABLED !== 'false', routingEnabled: process.env.ROUTING_ENABLED === 'true', paymentsEnabled: process.env.PAYMENTS_ENABLED === 'true', paymentProvider: process.env.PAYMENT_PROVIDER || '', paymentCurrency: (process.env.PAYMENT_CURRENCY || 'USD').toUpperCase(), premiumLaunchPromoEnabled: process.env.PREMIUM_LAUNCH_PROMO_ENABLED === 'true', premiumLaunchPromoEndDate: process.env.PREMIUM_LAUNCH_PROMO_END_DATE || '', freeMonthlyAiCredits: Number(process.env.FREE_MONTHLY_AI_CREDITS || 30), plusMonthlyAiCredits: Number(process.env.PLUS_MONTHLY_AI_CREDITS || 100), premiumMonthlyAiCredits: Number(process.env.PREMIUM_MONTHLY_AI_CREDITS || 300), ownerPremiumEmail: (process.env.OWNER_PREMIUM_EMAIL || '').trim().toLowerCase(), ownerPremiumUserId: process.env.OWNER_PREMIUM_USER_ID || '',
  authConfigured: Boolean(accessSecret && refreshSecret && process.env.MONGODB_URI), googleConfigured: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && process.env.GOOGLE_CALLBACK_URL)
};
