import test from 'node:test';
import assert from 'node:assert/strict';
import { can, memberFor, ROLE_PERMISSIONS } from '../src/utils/groupPermissions.js';
test('group roles expose least-privilege permissions', () => {
  const group = { members: [{ user: 'owner', role: 'owner', status: 'active' }, { user: 'viewer', role: 'viewer', status: 'active' }, { user: 'left', role: 'member', status: 'left' }] };
  assert.equal(can(group, 'owner', 'delete'), true);
  assert.equal(can(group, 'viewer', 'manage_members'), false);
  assert.equal(can(group, 'viewer', 'vote'), true);
  assert.equal(memberFor(group, 'left'), undefined);
  assert.equal(ROLE_PERMISSIONS.admin.includes('manage_invitations'), true);
});
