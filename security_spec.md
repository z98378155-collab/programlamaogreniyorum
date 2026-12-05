# Security Specification — KodAtölyesi Firestore Rules

## 1. Data Invariants
1. **Default Deny**: Every unmatched path in `/databases/{database}/documents` is denied for both read and write.
2. **Strict Ownership & Verified Email**: All reads and writes to `/users/{userId}` and its subcollections (`/notes/{noteId}`, `/practice/{challengeId}`, `/knowledge/{entryId}`) require an authenticated user (`request.auth != null`) with `request.auth.token.email_verified == true` (for writes) and `request.auth.uid == userId`.
3. **Master Gate**: Subcollection documents (`/notes/{noteId}`, `/practice/{challengeId}`, `/knowledge/{entryId}`) require the parent `/users/{userId}` document to exist (`exists(...)`), preventing orphaned records.
4. **Immutable Ownership & Timestamps**: `uid`, `ownerId`, `id`, `isSeeded`, and `createdAt` cannot be modified after creation. `createdAt` on create and `updatedAt` on create/update must equal `request.time`.
5. **Bounded Payloads & Strict Keys**: Every string has explicit `.size()` bounds, every ID matches `^[a-zA-Z0-9_\-]+$` with length <= 128, every array is bounded (`<= 150` / `<= 60` / `<= 15`) with element type checks, and no extra/shadow fields are permitted (`hasAll` + `hasOnly` on create; `affectedKeys().hasOnly(...)` on update).
6. **Zero Blanket List Queries**: Listing `/users` is denied; listing `/users/{userId}/notes`, `/users/{userId}/practice`, and `/users/{userId}/knowledge` enforces `resource.data.ownerId == request.auth.uid`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Profile Read**: `GET /users/user_a` with `auth: null` → `PERMISSION_DENIED`.
2. **Unverified Email Write**: `CREATE /users/user_a` with `email_verified: false` → `PERMISSION_DENIED`.
3. **Cross-User Profile Access**: `GET /users/user_b` signed in as `user_a` → `PERMISSION_DENIED`.
4. **User Directory Scraping**: `LIST /users` signed in as `user_a` → `PERMISSION_DENIED`.
5. **Shadow Field / Role Escalation on Profile Create**: `CREATE /users/user_a` adding `role: "admin"` → `PERMISSION_DENIED`.
6. **Poisoned Document ID**: `CREATE /users/user_a/notes/../../evil$id` → `PERMISSION_DENIED`.
7. **Orphaned Note Write**: `CREATE /users/user_a/notes/note_1` when `/users/user_a` does not exist → `PERMISSION_DENIED`.
8. **Identity Spoofing on Knowledge Entry**: `CREATE /users/user_a/knowledge/kb_1` with `ownerId: "user_b"` → `PERMISSION_DENIED`.
9. **Client-Forged Timestamp**: `CREATE /users/user_a/knowledge/kb_1` with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time` → `PERMISSION_DENIED`.
10. **Immutable Field Mutation**: `UPDATE /users/user_a/knowledge/kb_1` attempting to alter `isSeeded`, `createdAt`, or `ownerId` → `PERMISSION_DENIED`.
11. **Oversized Content / Denial-of-Wallet**: `CREATE /users/user_a/knowledge/kb_1` with `content` > 48,000 chars or `tags` > 15 items → `PERMISSION_DENIED`.
12. **Unbounded Array / Value Poisoning on Profile Update**: `UPDATE /users/user_a` setting `readChapters` to 200 items or `[12345]` (non-string) → `PERMISSION_DENIED`.
