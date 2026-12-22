export const GROUP_ROLES = ['owner', 'admin', 'member', 'viewer'];
export const ROLE_PERMISSIONS = {
  owner: ['read', 'edit_group', 'manage_members', 'manage_invitations', 'manage_polls', 'write_itinerary', 'write_discussion', 'manage_expenses', 'archive', 'delete'],
  admin: ['read', 'edit_group', 'manage_members', 'manage_invitations', 'manage_polls', 'write_itinerary', 'write_discussion', 'manage_expenses'],
  member: ['read', 'vote', 'write_itinerary', 'write_discussion', 'manage_expenses'],
  viewer: ['read', 'vote']
};
export function memberFor(group, userId) { return group.members.find((member) => String(member.user?._id || member.user) === String(userId) && member.status === 'active'); }
export function can(group, userId, permission) { const member = memberFor(group, userId); return Boolean(member && ROLE_PERMISSIONS[member.role]?.includes(permission)); }
export function denied(res, message = 'You do not have permission to perform this action.') { return res.status(403).json({ success: false, error: { code: 'FORBIDDEN', message } }); }
