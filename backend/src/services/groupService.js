import { GroupActivity } from '../models/GroupActivity.js';
import { Notification } from '../models/Notification.js';
export async function recordActivity(group, actor, type, summary, metadata = {}, dedupeKey = `${group._id}:${type}:${Date.now()}`) {
  const activity = await GroupActivity.create({ group: group._id, actor, type, summary, metadata, dedupeKey });
  const recipients = group.members.filter((m) => m.status === 'active' && String(m.user?._id || m.user) !== String(actor)).map((m) => ({ recipient: m.user?._id || m.user, group: group._id, type, title: 'Group trip update', body: summary, dedupeKey: `${dedupeKey}:${m.user?._id || m.user}` }));
  if (recipients.length) await Notification.insertMany(recipients, { ordered: false }).catch((error) => { if (error.code !== 11000) throw error; });
  return activity;
}
export function publicGroup(group) { const value = group.toObject ? group.toObject() : group; return { ...value, members: value.members.map((m) => ({ ...m, user: m.user && typeof m.user === 'object' ? { _id: m.user._id, fullName: m.user.fullName, email: m.user.email, profile: m.user.profile } : m.user })) }; }
