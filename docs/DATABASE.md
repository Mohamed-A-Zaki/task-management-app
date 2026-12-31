# Nasaq Database

This document records approved R1 changes for Project Foundation and registration and sign-in. The [original baseline](../ref/DATABASE.md) is read-only. Other features remain outside this review.

<a id="r1-identity"></a>
## R1 registration and sign-in ([FEAT-001](features/FEAT-001-registration-and-sign-in.md))

For this scope, the reference Better Auth schema instruction for accounts, verifications and sessions is superseded by [DB-018](#db-018), [DB-019](#db-019) and [DB-020](#db-020). Identity uses Passport ([TDR-001](tdrs/TDR-001-passport.md), [TDR-002](tdrs/TDR-002-local-strategy.md), [TDR-003](tdrs/TDR-003-google-oauth.md)) and global PostgreSQL tables through Prisma outside workspace RLS ([TDR-016](tdrs/TDR-016-postgresql.md), [TDR-017](tdrs/TDR-017-prisma.md), [TDR-034](tdrs/TDR-034-workspace-rls.md)).

```mermaid
erDiagram
    users ||--o| password_credentials : has
    users ||--o| google_identities : links
    users ||--o{ verification_tokens : requests
    users o|--o{ sessions : owns
```

Identity owns users, password_credentials, google_identities, verification_tokens and sessions. Account security owns the separate two_factors scope within Identity.

All five tables use UUID primary keys with database default `uuidv7()` and UTC `created_at` and `updated_at` timestamps ([TDR-036](tdrs/TDR-036-native-uuidv7.md), [TDR-041](tdrs/TDR-041-utc-instants.md)). Times are `timestamptz`. Fields are required unless marked nullable. Each `user_id` is a UUID foreign key to `users.id`. Soft deletion retains references. Prevent orphaned rows on physical deletion.

| Decision and table | Fields in scope | Constraints and access paths |
|---|---|---|
| [DB-017](#db-017) `users` | `email text`, `name text`, nullable `email_verified_at` and `deleted_at`. Other profile fields follow the reference baseline. | Unique index on `lower(email)` across workspaces ([PRD-001](prds/PRD-001-one-account-per-email.md), [PRD-005](prds/PRD-005-registration-fields.md)). |
| [DB-018](#db-018) `password_credentials` | `user_id`, `password_hash text` | Unique `user_id`. Require at least 10 characters before Argon2id hashing ([PRD-003](prds/PRD-003-password-minimum.md), [TDR-004](tdrs/TDR-004-argon2id.md)). |
| [DB-018](#db-018) `google_identities` | `user_id`, `google_subject text` | Separate unique indexes on each column enforce one Google identity per user and one owner per subject ([PRD-006](prds/PRD-006-google-verification.md), [PRD-007](prds/PRD-007-google-linking.md)). |
| [DB-019](#db-019) `verification_tokens` | `user_id`, `purpose text`, `token_hash text`, `issued_at`, `expires_at` | Unique `(user_id, purpose)`, unique `token_hash`. Check purpose in `email_verification` or `password_reset` and expiry after issue ([PRD-009](prds/PRD-009-verification-link-lifecycle.md), [PRD-204](prds/PRD-204-password-recovery.md)). |
| [DB-020](#db-020) `sessions` | Nullable `user_id`, `sid_hash text`, `session_data jsonb` for express-session state | Unique session ID digest. Index `user_id` for revocation. Anonymous pre-sessions have no owner ([TDR-005](tdrs/TDR-005-server-sessions.md), [TDR-006](tdrs/TDR-006-session-store.md), [TDR-047](tdrs/TDR-047-csrf-sessions.md), [TDR-053](tdrs/TDR-053-encryption-boundaries.md)). |

**Enforcement and lifecycle**

- Require full name, email and password for email registration. Accept Google verification only for the supplied address, otherwise send verification mail. A matching email never establishes a link. Require original sign-in and explicit linking in settings. Bind OAuth state to the initiating session and operation and consume it once ([PRD-005](prds/PRD-005-registration-fields.md), [PRD-006](prds/PRD-006-google-verification.md), [PRD-007](prds/PRD-007-google-linking.md), [TDR-049](tdrs/TDR-049-google-return.md)).
- Pending users may correct the address, resend or sign out. Deny workspace access until verification. A correction atomically clears verification and invalidates the previous address's link. Verification links last 24 hours. Allow resend after one minute. Serialize issuance per user and purpose and replace the prior digest atomically ([PRD-004](prds/PRD-004-email-verification.md), [PRD-008](prds/PRD-008-pending-access.md), [PRD-009](prds/PRD-009-verification-link-lifecycle.md)).
- Return the same reset response for every address. Issue a 30-minute link only for a verified password account. Privately direct Google-only owners to Google recovery. For either purpose, consume the matching unexpired digest and apply the change in one transaction. Reset enforces the registration minimum, revokes all sessions atomically and requires normal sign-in ([PRD-204](prds/PRD-204-password-recovery.md)).
- Store only token digests. Write mail events to `outbox_events` transactionally, exclude raw links from payloads and recheck validity before retries ([TDR-053](tdrs/TDR-053-encryption-boundaries.md), [TDR-054](tdrs/TDR-054-transactional-outbox.md), [TDR-055](tdrs/TDR-055-consumer-retries.md)).
- Discard pre-session state and rotate session and CSRF state on authentication. Require all applicable factors before authenticated session creation. Pending email access stays restricted. Authenticated sessions have no default idle or absolute expiry. Sign-out removes the current session ([PRD-011](prds/PRD-011-session-duration.md), [PRD-014](prds/PRD-014-sign-in-completion.md), [TDR-047](tdrs/TDR-047-csrf-sessions.md)).

**[DB-021](#db-021) Redis login attempts** ([PRD-010](prds/PRD-010-failed-sign-in-limit.md), [TDR-045](tdrs/TDR-045-redis-limits.md), [TDR-046](tdrs/TDR-046-login-window.md))

```mermaid
flowchart LR
    Pair[Source and account] --> Window[Failure sorted set]
    Window -->|Fifth failure in 15 minutes| Block[15-minute block]
```

| Access | Key scope and action |
|---|---|
| Failed sign-in | Per source and account, atomically prune the rolling 15-minute window and add a distinct member scored by failure time. Start the block on failure five. |
| Retry | Check the same pair. Never extend the block on a blocked retry. Expire stale windows and blocks. Keep responses independent of account existence and general traffic limits separate. |

Redis holds transient attempts only. PostgreSQL remains authoritative for identity data ([TDR-018](tdrs/TDR-018-redis-bullmq.md)). Follow [TDR-042](tdrs/TDR-042-expand-contract.md) for compatible migrations. This design creates no migrations or seeds.

## R1 identity decisions approved 2026-12-31

| ID | Decision | Source | Status | Options offered | Related | Date |
|---|---|---|---|---|---|---|
| <a id="db-017"></a>[DB-017](#db-017) | Global email uniqueness | Derived | Approved | No options offered | [PRD-001](prds/PRD-001-one-account-per-email.md) | 2026-12-31 |
| <a id="db-018"></a>[DB-018](#db-018) | Separate credentials and Google identities | Open | Approved | A (recommended, chosen) separate tables with at most one Google identity per user / B password hash on users and separate Google identities / C Not decided yet | [PRD-007](prds/PRD-007-google-linking.md), [PRD-014](prds/PRD-014-sign-in-completion.md) | 2026-12-31 |
| <a id="db-019"></a>[DB-019](#db-019) | One token row per user and purpose | Open | Approved | A (recommended, chosen) shared table / B separate tables by purpose / C Not decided yet | [PRD-009](prds/PRD-009-verification-link-lifecycle.md), [PRD-204](prds/PRD-204-password-recovery.md) | 2026-12-31 |
| <a id="db-020"></a>[DB-020](#db-020) | PostgreSQL sessions | Derived | Approved | No options offered | [PRD-011](prds/PRD-011-session-duration.md), [TDR-006](tdrs/TDR-006-session-store.md) | 2026-12-31 |
| <a id="db-021"></a>[DB-021](#db-021) | Redis failure window per source and account | Derived | Approved | No options offered | [PRD-010](prds/PRD-010-failed-sign-in-limit.md), [TDR-046](tdrs/TDR-046-login-window.md) | 2026-12-31 |

No pending or blocked decisions in this registration and sign-in scope.

## R1 Project Foundation ([FEAT-063](features/FEAT-063-project-foundation.md))

Reuse the [identity schema](#r1-identity). This section defines the shared persistence boundary. Workspace creation, membership management and product journeys remain in their owning features.

```mermaid
erDiagram
    users ||--o{ memberships : has
    workspaces ||--o{ memberships : contains
    users o|--o{ sessions : owns
    workspaces o|--o{ outbox_events : scopes
    outbox_events ||--o{ event_deliveries : requires
    event_deliveries o|--o| audit_logs : closure_evidence
    outbox_events o|--o{ event_consumptions : tracks
```

The last two edges are logical. Closure evidence survives delivery deletion. Every receipt identifies its original event even after the outbox row is gone. No cascading deletion or mandatory foreign key connects receipts to disposable outbox rows.

### Access and ownership

- [DB-022](#db-022) Identity owns global `users` and `sessions`. Reuse [DB-017](#db-017) and [DB-020](#db-020). A browser cookie lifetime never determines authenticated row expiry. Reject missing, pending or revoked credentials for workspace access. See [TDR-071](tdrs/TDR-071-prisma-session-store.md) and [TDR-072](tdrs/TDR-072-persistent-cookie.md).
- [DB-023](#db-023) Workspaces owns `workspaces.id` and `memberships`. Membership requires UUID foreign keys `workspace_id` and `user_id`, a role and membership status. Enforce uniqueness on `(workspace_id,user_id)` and index user membership lookups. Identity does not grant workspace rights. In one transaction set local user context from the verified session, check the caller's own membership, then set local workspace context. Deny missing or unauthorized context. Apply effective permission checks to each operation ([TDR-038](tdrs/TDR-038-tenant-transactions.md), [TDR-039](tdrs/TDR-039-membership-context.md), [TDR-044](tdrs/TDR-044-permissions.md)).
- All tenant rows use RLS on reads and writes, unique `(workspace_id,id)` and composite references between tenant tables. Global identity and global event rows cannot be read through tenant access. Restrict system work to explicit grants. The application role cannot bypass RLS ([TDR-034](tdrs/TDR-034-workspace-rls.md), [TDR-037](tdrs/TDR-037-tenant-foreign-keys.md), [TDR-040](tdrs/TDR-040-database-roles.md)).

### Shared event storage

Common infrastructure owns all three tables. Use the existing UUIDv7 primary key and UTC timestamp conventions ([TDR-036](tdrs/TDR-036-native-uuidv7.md), [TDR-041](tdrs/TDR-041-utc-instants.md)). Fields are required unless marked nullable.

| Table | Fields | Constraints and access paths |
|---|---|---|
| `outbox_events` | `scope text`, nullable `workspace_id uuid` referencing workspaces, `type text`, `aggregate_id uuid`, `payload jsonb`, `attempts integer`, nullable `processed_at timestamptz` | Require exactly global scope with no workspace or workspace scope with an existing workspace. Nonnegative attempts. Index pending rows by creation time and ID where processed_at is null, and processed time for cleanup. |
| `event_deliveries` | `id uuid` PK, `event_id uuid` FK to outbox_events, `consumer text`, `status text`, nullable `closed_at timestamptz`, `closed_by uuid` and `closure_reason text`, `created_at timestamptz`, `updated_at timestamptz` | Unique `(event_id,consumer)`. Restrict status to Pending, Succeeded, Failed or Closed. Index `(event_id,status)` for completion checks. Inherit access from the parent event for reads and writes. |
| `event_consumptions` | `event_id uuid`, `consumer text`, `scope text`, nullable `workspace_id uuid`, creation timestamp as success evidence | Unique `(event_id,consumer)` across all scopes. Copy the original scope and workspace under the same scope constraint and isolation rules. No payload. Preserve evidence independently of source cleanup. |

[DB-024](#db-024) Persist each event with its business change in a single transaction. Rollback produces no deliverable event. Authorize global operations separately. A missing tenant context never implies global access. Permit only the restricted relay to dispatch across scopes. Revalidate the scope before consumer work. Preserve the original event ID on retries and keep secrets out of events ([TDR-054](tdrs/TDR-054-transactional-outbox.md), [TDR-070](tdrs/TDR-070-identity-link-hmac.md)).

[DB-025](#db-025) For local changes, insert the unique receipt and apply the effect in the same transaction. A duplicate skips the effect. Rollback leaves no success receipt. Concurrent deliveries must commit at most one local change per consumer. Retain exhausted failures for investigation ([TDR-055](tdrs/TDR-055-consumer-retries.md)). This transaction cannot guarantee exactly-once delivery by external services.

[DB-026](#db-026) Apply the [baseline retention rule](../ref/DATABASE.md) to processed outbox rows after seven days. Never treat dispatch alone as proof of consumer success. Keep minimal receipts until replay is demonstrably closed, including delayed retries and failed work. If closure cannot be proven, retain the receipt. A missing source row is never grounds to repeat an effect or substitute another event.

### Required deliveries and completion

[DB-027](#db-027) extends [DB-024](#db-024) through [DB-026](#db-026). In the transaction that creates the event, snapshot the required consumers as one Pending row per consumer. Retries use this original set. Apply parent scope through the event reference under RLS, including checks on insert and update. Prevent reassignment to a different event or consumer. Only explicitly authorized global operations may access global deliveries.

| Transition | Required behavior |
|---|---|
| Pending or Failed to Succeeded | For a local effect commit the change, unique success receipt and delivery transition together. A duplicate must not repeat the effect. |
| Pending or Failed to Failed | Preserve retry eligibility under the approved retry policy. Exhaustion alone does not close a delivery. |
| Failed to Closed | Require authorized manual action, the actor identifier, closure time and a nonblank reason. Store closure fields only for Closed. Never create a success receipt for closure. |

Succeeded and Closed are terminal. Serialize the completion check per event with terminal transitions. Set `processed_at` once when every required delivery has succeeded or been explicitly closed. Pending or Failed rows prevent completion. Duplicate callbacks cannot move the timestamp forward. The owner chose completion over dispatch as the retention start. An alternative archive for unfinished work was rejected.

An event first becomes eligible for cleanup at `processed_at` plus seven full days. Preserve the independent receipt rule in [DB-026](#db-026). Do not cascade deletion to success evidence. A closed or missing delivery cannot authorize a retry.

Test cross-workspace denial, rollback during fan-out, two consumers completing concurrently, a retry racing manual closure, missing closure evidence, failed work beyond seven days and cleanup immediately before and at the cutoff.

### Manual closure evidence

[DB-028](#db-028) extends [DB-027](#db-027) for [PRD-393](prds/PRD-393-manual-delivery-closure.md). The common audit service owns the append-only `audit_logs` table. Follow the [baseline](../ref/DATABASE.md) monthly partitioning and retain closure records for one year from closure, independently of outbox cleanup.

| Closure evidence | Storage rule |
|---|---|
| Actor and time | Required `actor_id uuid` from authenticated operator context and `created_at timestamptz` equal to the closure time. |
| Action and target | Required `action text` identifying manual closure and `target` identifying the delivery by UUID. Preserve the identifier without a cascading foreign key. Index target and time for review. |
| Context | Required `metadata jsonb` limited to event ID, consumer, scope, workspace ID when applicable and nonblank reason. Exclude event payloads, secrets and sensitive content. |

Apply workspace isolation to scoped evidence and restrict global evidence to authorized operations. Write the evidence and Failed-to-Closed transition atomically under the same concurrency control as retry completion. Roll back on audit failure. A closure never creates an `event_consumptions` receipt.

After seven days from `processed_at`, verify evidence for every Closed delivery before removing delivery rows and the parent event in one transaction. If evidence is missing, stop cleanup for that event. Preserve [success receipts](#db-026) independently. Verify denied access, concurrent retry, audit failure, the cleanup cutoff and evidence retrieval after parent removal.

### Verification and rollout

Use reviewed compatible migrations ([TDR-042](tdrs/TDR-042-expand-contract.md)). No new seed data is specified. Test both scopes under runtime privileges, concurrent duplicates, independent consumers, rollback, delayed retries after cleanup and failed delivery. Include receipt integrity and workspace isolation in restoration and rollback rehearsals ([PRD-391](prds/PRD-391-verified-recovery.md), [PRD-392](prds/PRD-392-verified-rollback.md)).

### Foundation decision log

| ID | Decision | Source | Status | Options offered | Related | Date |
|---|---|---|---|---|---|---|
| <a id="db-022"></a>[DB-022](#db-022) | Reuse global identity and sessions | Derived | Approved | No options offered | [PRD-385](prds/PRD-385-protected-access.md), [TDR-071](tdrs/TDR-071-prisma-session-store.md), [TDR-072](tdrs/TDR-072-persistent-cookie.md) | 2026-12-31 |
| <a id="db-023"></a>[DB-023](#db-023) | Verify membership before establishing workspace context | Derived | Approved | No options offered | [PRD-386](prds/PRD-386-workspace-isolation.md), [PRD-387](prds/PRD-387-server-permissions.md), [TDR-039](tdrs/TDR-039-membership-context.md) | 2026-12-31 |
| <a id="db-024"></a>[DB-024](#db-024) | Scope one outbox explicitly | Open | Approved | A (recommended, chosen) one scoped table with RLS and restricted relay / B separate global and workspace tables / C Not decided yet | [PRD-388](prds/PRD-388-event-processing.md), [TDR-054](tdrs/TDR-054-transactional-outbox.md) | 2026-12-31 |
| <a id="db-025"></a>[DB-025](#db-025) | Record success per event and consumer | Open | Approved | A (recommended, chosen) dedicated receipts atomic with local effects / B deduplicate in each consumer data store / C Not decided yet | [PRD-388](prds/PRD-388-event-processing.md), [TDR-055](tdrs/TDR-055-consumer-retries.md) | 2026-12-31 |
| <a id="db-026"></a>[DB-026](#db-026) | Retain minimal evidence while replay is possible | Open | Approved | A (recommended, chosen) retain until replay closure is proven / B stop automatic replay after seven days and review older events / C Not decided yet | [PRD-388](prds/PRD-388-event-processing.md), [TDR-055](tdrs/TDR-055-consumer-retries.md) | 2026-12-31 |
| <a id="db-027"></a>[DB-027](#db-027) | Track required deliveries and start retention on terminal completion | Open | Approved | A (recommended, chosen) separate delivery rows / B expand success receipts to include pending and closed work / C Not decided yet | [PRD-388](prds/PRD-388-event-processing.md), [TDR-055](tdrs/TDR-055-consumer-retries.md), [DB-026](#db-026) | 2026-12-31 |
| <a id="db-028"></a>[DB-028](#db-028) | Preserve manual closure evidence independently | Open | Approved | A (recommended, chosen) audit closure before deleting delivery and event rows, keep receipts independent / B retain events and deliveries for the audit period / C Not decided yet | [PRD-393](prds/PRD-393-manual-delivery-closure.md), [DB-027](#db-027) | 2026-12-31 |

No pending database decisions in this foundation group.
