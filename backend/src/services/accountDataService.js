import { AffiliateClick } from '../models/AffiliateClick.js';
import { AiCreditAccount } from '../models/AiCreditAccount.js';
import { AiCreditLedger } from '../models/AiCreditLedger.js';
import { AiUsage } from '../models/AiUsage.js';
import { Conversation } from '../models/Conversation.js';
import { ConversationMessage } from '../models/ConversationMessage.js';
import { Expense } from '../models/Expense.js';
import { Group } from '../models/Group.js';
import { GroupActivity } from '../models/GroupActivity.js';
import { GroupInvitation } from '../models/GroupInvitation.js';
import { GroupMessage } from '../models/GroupMessage.js';
import { GroupPoll } from '../models/GroupPoll.js';
import { MarketplaceInquiry } from '../models/MarketplaceInquiry.js';
import { Notification } from '../models/Notification.js';
import { PartnerApplication } from '../models/PartnerApplication.js';
import { PartnerProfile } from '../models/PartnerProfile.js';
import { PasswordResetToken } from '../models/PasswordResetToken.js';
import { PaymentTransaction } from '../models/PaymentTransaction.js';
import { RefreshSession } from '../models/RefreshSession.js';
import { SafetyProfile } from '../models/SafetyProfile.js';
import { SavedDestination } from '../models/SavedDestination.js';
import { TravelAchievement } from '../models/TravelAchievement.js';
import { TravelMemory } from '../models/TravelMemory.js';
import { TravelMemorySetting } from '../models/TravelMemorySetting.js';
import { TravelPassport } from '../models/TravelPassport.js';
import { Trip } from '../models/Trip.js';
import { UserSubscription } from '../models/UserSubscription.js';
import { VerificationToken } from '../models/VerificationToken.js';
import { VisitedDestination } from '../models/VisitedDestination.js';
import { User } from '../models/User.js';

const SENSITIVE_KEYS = /password|token|secret|hash|providerCustomerId|providerSubscriptionId|authorization/i;
const EXPORT_LIMIT_BYTES = 2 * 1024 * 1024;

export function cleanForExport(value) {
  if (Array.isArray(value)) return value.map(cleanForExport);
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).filter(([key]) => key !== '__v' && !SENSITIVE_KEYS.test(key)).map(([key, item]) => [key, cleanForExport(item)]));
}

async function findMany(Model, filter) { return Model.find(filter).lean(); }

export async function buildAccountExport(userId) {
  const id = userId;
  const conversations = await findMany(Conversation, { owner: id });
  const conversationIds = conversations.map((item) => item._id);
  const groups = await findMany(Group, { $or: [{ owner: id }, { 'members.user': id }] });
  const data = {
    profile: await UserProjection(id),
    preferences: {
      travelDna: (await UserProjection(id)).travelDna,
      memorySettings: await findMany(TravelMemorySetting, { user: id }),
      safetyProfile: await findMany(SafetyProfile, { owner: id })
    },
    trips: await findMany(Trip, { owner: id }),
    savedDestinations: await findMany(SavedDestination, { user: id }),
    expenses: await findMany(Expense, { owner: id }),
    passport: await findMany(TravelPassport, { user: id }),
    visitedDestinations: await findMany(VisitedDestination, { owner: id }),
    achievements: await findMany(TravelAchievement, { owner: id }),
    memories: await findMany(TravelMemory, { owner: id }),
    conversations,
    conversationMessages: await findMany(ConversationMessage, { owner: id, ...(conversationIds.length ? {} : { _id: { $in: [] } }) }),
    groups,
    groupMessages: await findMany(GroupMessage, { author: id }),
    groupPolls: await findMany(GroupPoll, { $or: [{ creator: id }, { 'votes.user': id }] }),
    groupInvitations: await findMany(GroupInvitation, { $or: [{ inviter: id }, { invitee: id }] }),
    notifications: await findMany(Notification, { recipient: id }),
    partnerApplications: await findMany(PartnerApplication, { applicant: id }),
    partnerProfile: await findMany(PartnerProfile, { owner: id }),
    marketplaceInquiries: await findMany(MarketplaceInquiry, { requester: id }),
    affiliateClicks: await findMany(AffiliateClick, { user: id }),
    aiUsage: await findMany(AiUsage, { user: id }),
    aiCredits: {
      account: await findMany(AiCreditAccount, { user: id }),
      ledger: await findMany(AiCreditLedger, { user: id })
    },
    subscription: await findMany(UserSubscription, { user: id }),
    paymentTransactions: await findMany(PaymentTransaction, { user: id })
  };
  const payload = { format: 'global-ai-travel-companion-account-export', version: 1, generatedAt: new Date().toISOString(), data: cleanForExport(data) };
  const serialized = JSON.stringify(payload);
  if (Buffer.byteLength(serialized, 'utf8') > EXPORT_LIMIT_BYTES) {
    const error = new Error('The account export is too large to prepare safely.');
    error.code = 'EXPORT_TOO_LARGE';
    error.statusCode = 413;
    throw error;
  }
  return payload;
}

async function UserProjection(id) {
  return User.findById(id).select('-passwordHash -googleSubject').lean();
}

async function remove(Model, filter, counts, key) {
  const result = await Model.deleteMany(filter);
  counts[key] = result.deletedCount || 0;
}

export async function deleteAccountData(userId) {
  const id = userId;
  const counts = {};
  const trips = await Trip.find({ owner: id }).select('_id').lean();
  const tripIds = trips.map((item) => item._id);
  const conversations = await Conversation.find({ owner: id }).select('_id').lean();
  const conversationIds = conversations.map((item) => item._id);
  const ownedGroups = await Group.find({ owner: id }).select('_id members').lean();
  const ownedGroupIds = ownedGroups.map((item) => item._id);

  await remove(RefreshSession, { user: id }, counts, 'sessions');
  await remove(VerificationToken, { user: id }, counts, 'verificationTokens');
  await remove(PasswordResetToken, { user: id }, counts, 'passwordResetTokens');
  await remove(Expense, { owner: id }, counts, 'expenses');
  if (tripIds.length) await remove(Expense, { trip: { $in: tripIds } }, counts, 'tripExpenses');
  await remove(Trip, { owner: id }, counts, 'trips');
  await remove(SavedDestination, { user: id }, counts, 'savedDestinations');
  await remove(TravelMemory, { owner: id }, counts, 'memories');
  await remove(TravelMemorySetting, { user: id }, counts, 'memorySettings');
  await remove(TravelPassport, { user: id }, counts, 'passports');
  await remove(VisitedDestination, { owner: id }, counts, 'visitedDestinations');
  await remove(TravelAchievement, { owner: id }, counts, 'achievements');
  await remove(SafetyProfile, { owner: id }, counts, 'safetyProfiles');
  await remove(ConversationMessage, { owner: id }, counts, 'conversationMessages');
  if (conversationIds.length) await remove(ConversationMessage, { conversation: { $in: conversationIds } }, counts, 'conversationMessagesByConversation');
  await remove(Conversation, { owner: id }, counts, 'conversations');
  await remove(GroupMessage, { author: id }, counts, 'groupMessages');
  await remove(GroupPoll, { creator: id }, counts, 'groupPolls');
  await GroupPoll.updateMany({ 'votes.user': id }, { $pull: { votes: { user: id } } });
  await remove(GroupInvitation, { $or: [{ inviter: id }, { invitee: id }] }, counts, 'groupInvitations');
  await remove(Notification, { recipient: id }, counts, 'notifications');
  await remove(PartnerApplication, { applicant: id }, counts, 'partnerApplications');
  await remove(PartnerProfile, { owner: id }, counts, 'partnerProfiles');
  await remove(MarketplaceInquiry, { requester: id }, counts, 'marketplaceInquiries');
  await remove(AffiliateClick, { user: id }, counts, 'affiliateClicks');
  await remove(AiUsage, { user: id }, counts, 'aiUsage');
  await remove(AiCreditAccount, { user: id }, counts, 'aiCreditAccounts');
  await remove(AiCreditLedger, { user: id }, counts, 'aiCreditLedger');
  await remove(UserSubscription, { user: id }, counts, 'subscriptions');
  await remove(PaymentTransaction, { user: id }, counts, 'paymentTransactions');

  for (const group of ownedGroups) {
    const remaining = (group.members || []).filter((member) => member.user?.toString() !== id.toString() && member.status !== 'left');
    if (remaining.length) {
      await Group.updateOne({ _id: group._id }, { $set: { owner: remaining[0].user }, $pull: { members: { user: id } } });
    } else {
      await Group.deleteOne({ _id: group._id });
      await GroupActivity.deleteMany({ group: group._id });
      await GroupMessage.deleteMany({ group: group._id });
      await GroupPoll.deleteMany({ group: group._id });
    }
  }
  if (ownedGroupIds.length) await GroupActivity.deleteMany({ actor: id, group: { $in: ownedGroupIds } });
  await Group.updateMany({ 'members.user': id }, { $pull: { members: { user: id } } });
  await GroupActivity.deleteMany({ actor: id });
  await User.deleteOne({ _id: id });
  return counts;
}
