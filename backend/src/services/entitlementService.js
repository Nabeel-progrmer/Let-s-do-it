import { env } from '../config/env.js';
import { UserSubscription } from '../models/UserSubscription.js';
import { ComplimentaryEntitlement } from '../models/ComplimentaryEntitlement.js';

const promoEnd = env.premiumLaunchPromoEndDate && !Number.isNaN(Date.parse(env.premiumLaunchPromoEndDate)) ? new Date(env.premiumLaunchPromoEndDate) : null;
export const launchPrice = (standardPriceMinor) => Math.round(standardPriceMinor * 0.2);
function promotion(standardPriceMinor, interval) { return env.premiumLaunchPromoEnabled && promoEnd && promoEnd > new Date() ? { enabled: true, discountPercent: 80, priceMinor: launchPrice(standardPriceMinor), currency: 'USD', interval, endDate: promoEnd.toISOString(), eligibility: 'Eligible new subscribers before the stated end date', renewalPriceMinor: standardPriceMinor } : { enabled: false }; }

export const PLAN_LIMITS = {
  free: { maxActiveTrips: 3, maxSavedDestinations: 20, maxOfflinePacks: 3, maxTravelMemories: 50, monthlyAiCredits: env.freeMonthlyAiCredits, advancedResearch: false, advancedBudget: false },
  plus: { maxActiveTrips: 10, maxSavedDestinations: 100, maxOfflinePacks: 10, maxTravelMemories: 200, monthlyAiCredits: env.plusMonthlyAiCredits, advancedResearch: true, advancedBudget: true },
  pro: { maxActiveTrips: 50, maxSavedDestinations: 500, maxOfflinePacks: 25, maxTravelMemories: 1000, monthlyAiCredits: env.premiumMonthlyAiCredits, advancedResearch: true, advancedBudget: true },
  premium: { maxActiveTrips: 50, maxSavedDestinations: 500, maxOfflinePacks: 25, maxTravelMemories: 1000, monthlyAiCredits: env.premiumMonthlyAiCredits, advancedResearch: true, advancedBudget: true }
};

const free = { key: 'free', name: 'Free Explorer', tier: 'free', description: 'A useful foundation for planning the next journey.', priceMinor: 0, currency: 'USD', interval: 'none', aiCredits: env.freeMonthlyAiCredits, limits: PLAN_LIMITS.free, features: [`${env.freeMonthlyAiCredits} AI credits per month`, 'Up to 3 active trips', 'Up to 20 saved destinations', 'Basic trip planning and budget tools', 'Travel Passport, Language and Safety basics', 'Offline travel basics'] };
const plusMonthly = { key: 'travel_plus_monthly', name: 'Travel Plus', tier: 'plus', billingLabel: 'Monthly', description: 'More planning capacity and advanced travel intelligence.', priceMinor: 300, standardPriceMinor: 300, currency: 'USD', interval: 'month', aiCredits: env.plusMonthlyAiCredits, limits: PLAN_LIMITS.plus, promotion: promotion(300, 'month'), features: [`${env.plusMonthlyAiCredits} AI credits per month`, 'Up to 10 active trips', 'Up to 100 saved destinations', 'Advanced trip and budget analysis'] };
const plusAnnual = { key: 'travel_plus_annual', name: 'Travel Plus', tier: 'plus', billingLabel: 'Annual', description: 'More planning capacity and advanced travel intelligence.', priceMinor: 3000, standardPriceMinor: 3000, currency: 'USD', interval: 'year', aiCredits: env.plusMonthlyAiCredits, limits: PLAN_LIMITS.plus, promotion: promotion(3000, 'year'), features: [`${env.plusMonthlyAiCredits} AI credits per month`, 'Up to 10 active trips', 'Up to 100 saved destinations', 'Advanced trip and budget analysis'] };
const proMonthly = { key: 'travel_pro_monthly', name: 'Travel Pro', tier: 'pro', billingLabel: 'Monthly', description: 'The highest operational planning tier currently defined.', priceMinor: 900, standardPriceMinor: 900, currency: 'USD', interval: 'month', aiCredits: env.premiumMonthlyAiCredits, limits: PLAN_LIMITS.pro, promotion: promotion(900, 'month'), features: [`${env.premiumMonthlyAiCredits} AI credits per month`, 'Up to 50 active trips', 'Up to 500 saved destinations', 'Advanced trip and budget analysis'] };
const proAnnual = { key: 'travel_pro_annual', name: 'Travel Pro', tier: 'pro', billingLabel: 'Annual', description: 'The highest operational planning tier currently defined.', priceMinor: 9000, standardPriceMinor: 9000, currency: 'USD', interval: 'year', aiCredits: env.premiumMonthlyAiCredits, limits: PLAN_LIMITS.pro, promotion: promotion(9000, 'year'), features: [`${env.premiumMonthlyAiCredits} AI credits per month`, 'Up to 50 active trips', 'Up to 500 saved destinations', 'Advanced trip and budget analysis'] };

export const PLAN_DEFINITIONS = { free, travel_plus_monthly: plusMonthly, travel_plus_annual: plusAnnual, travel_pro_monthly: proMonthly, travel_pro_annual: proAnnual, premium: { ...proMonthly, key: 'premium', name: 'Premium (legacy)', description: 'Backward-compatible legacy premium entitlement.', priceMinor: 500, standardPriceMinor: 500, promotion: promotion(500, 'month') } };
export const PUBLIC_PLAN_KEYS = ['free', 'travel_plus_monthly', 'travel_plus_annual', 'travel_pro_monthly', 'travel_pro_annual'];
export const PUBLIC_PLAN_DEFINITIONS = PUBLIC_PLAN_KEYS.map((key) => PLAN_DEFINITIONS[key]);

export function planTier(planKey = 'free') { if (planKey === 'premium') return 'premium'; if (planKey === 'plus' || String(planKey).startsWith('travel_plus')) return 'plus'; if (planKey === 'pro' || String(planKey).startsWith('travel_pro')) return 'pro'; return 'free'; }
export function planLimits(plan = 'free') { return PLAN_LIMITS[planTier(plan)] || PLAN_LIMITS.free; }
export function hasEntitlement(subscription, planKey = 'premium') { return subscription?.planKey === planKey && ['active', 'trialing'].includes(subscription.status) && (!subscription.currentPeriodEnd || new Date(subscription.currentPeriodEnd) > new Date()); }
export function currentPlan(subscription) { return hasEntitlement(subscription, subscription?.planKey || '') ? planTier(subscription.planKey) : 'free'; }
function ownerMatch(user) { if (!user?.emailVerifiedAt) return false; const idMatch = env.ownerPremiumUserId && String(user?._id) === env.ownerPremiumUserId; const emailMatch = env.ownerPremiumEmail && String(user?.email || '').toLowerCase() === env.ownerPremiumEmail; return idMatch || emailMatch; }
export async function ensureOwnerGrant(user) {
  if (!user?._id) return null;
  const existing = await ComplimentaryEntitlement.findOne({ user: user._id, source: 'owner_complimentary', revokedAt: null }).lean();
  if (existing) return existing;
  if (!ownerMatch(user)) return null;
  return ComplimentaryEntitlement.findOneAndUpdate({ user: user._id, source: 'owner_complimentary' }, { $setOnInsert: { user: user._id, planKey: 'premium', source: 'owner_complimentary', grantedAt: new Date() }, $set: { revokedAt: null } }, { upsert: true, new: true }).lean();
}
export async function getEffectiveEntitlement(user) {
  const ownerGrant = await ensureOwnerGrant(user);
  if (ownerGrant && (!ownerGrant.expiresAt || new Date(ownerGrant.expiresAt) > new Date())) return { plan: 'premium', tier: 'premium', source: 'owner_complimentary', ownerComplimentary: true, subscription: null, grant: ownerGrant, limits: PLAN_LIMITS.premium };
  const subscription = await UserSubscription.findOne({ user: user._id }).select('-providerSubscriptionId').lean();
  const plan = currentPlan(subscription); return { plan, tier: planTier(plan), source: plan !== 'free' ? 'subscription' : 'free', ownerComplimentary: false, subscription, grant: null, limits: planLimits(plan) };
}
