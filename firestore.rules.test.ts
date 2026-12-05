/**
 * Phase 0 Security TDD Test Specification for KodAtölyesi Firestore Rules.
 * Verifies all 12 "Dirty Dozen" adversarial payloads are rejected by firestore.rules.
 */

export interface AdversarialTestCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_TESTS: AdversarialTestCase[] = [
  {
    id: 1,
    name: 'Unauthenticated Profile Read',
    operation: 'get',
    path: '/users/user_a',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Unverified Email Write',
    operation: 'create',
    path: '/users/user_a',
    auth: { uid: 'user_a', email_verified: false },
    payload: { uid: 'user_a', displayName: 'Test' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Cross-User Profile Access',
    operation: 'get',
    path: '/users/user_b',
    auth: { uid: 'user_a', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'User Directory Scraping (List /users)',
    operation: 'list',
    path: '/users',
    auth: { uid: 'user_a', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Shadow Field Role Escalation on Profile Create',
    operation: 'create',
    path: '/users/user_a',
    auth: { uid: 'user_a', email_verified: true },
    payload: { uid: 'user_a', displayName: 'Ada', role: 'admin' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Poisoned Document ID',
    operation: 'create',
    path: '/users/user_a/notes/bad$id..hack',
    auth: { uid: 'user_a', email_verified: true },
    payload: { id: 'bad$id..hack', ownerId: 'user_a', title: 'Test', content: 'Body' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Orphaned Subcollection Note Write',
    operation: 'create',
    path: '/users/user_without_profile/notes/note_1',
    auth: { uid: 'user_without_profile', email_verified: true },
    payload: { id: 'note_1', ownerId: 'user_without_profile', title: 'Orphan', content: 'Body' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Identity Spoofing on Knowledge Entry Create',
    operation: 'create',
    path: '/users/user_a/knowledge/kb_1',
    auth: { uid: 'user_a', email_verified: true },
    payload: { id: 'kb_1', ownerId: 'user_b', title: 'Spoof', content: 'Body' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Client-Forged Timestamp on Knowledge Entry',
    operation: 'create',
    path: '/users/user_a/knowledge/kb_1',
    auth: { uid: 'user_a', email_verified: true },
    payload: { id: 'kb_1', ownerId: 'user_a', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Immutable Field Mutation on Knowledge Update',
    operation: 'update',
    path: '/users/user_a/knowledge/kb_1',
    auth: { uid: 'user_a', email_verified: true },
    payload: { isSeeded: false, ownerId: 'user_b', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Oversized Knowledge Content Payload (> 48000 chars)',
    operation: 'create',
    path: '/users/user_a/knowledge/kb_1',
    auth: { uid: 'user_a', email_verified: true },
    payload: { id: 'kb_1', ownerId: 'user_a', title: 'Big', content: 'x'.repeat(49000) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Value Poisoning on Progress Array',
    operation: 'update',
    path: '/users/user_a',
    auth: { uid: 'user_a', email_verified: true },
    payload: { readChapters: [12345] },
    expected: 'PERMISSION_DENIED',
  },
];
