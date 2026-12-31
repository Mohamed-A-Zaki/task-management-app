# TDR-071: Use a Prisma adapter for express-session

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-385](../prds/PRD-385-protected-access.md), [PRD-011](../prds/PRD-011-session-duration.md), [PRD-204](../prds/PRD-204-password-recovery.md), [TDR-005](TDR-005-server-sessions.md), [TDR-006](TDR-006-session-store.md), [TDR-017](TDR-017-prisma.md)

## Context
The [session table](../DATABASE.md#db-020) stores a digest and supports revocation by user. This applies to [R1 Project Foundation](../features/FEAT-063-project-foundation.md).

## Options offered and your choice
**Question:** How should express-session use PostgreSQL?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Build a small Prisma adapter in identity/data | Yes | Yes |
| B | Revisit schema and expiry to evaluate connect-pg-simple | No | No |
| C | Not decided yet | No | No |

## Decision
Implement the [express-session store contract](https://expressjs.com/en/resources/middleware/session.html) under backend/src/modules/identity/data/session-store/. Look up sessions by identifier digest. Keep raw identifiers out of persisted state and logs. Authenticated sessions have no idle or absolute timeout. Cookie expiry must not trigger row expiry. Preserve revocation across concurrent saves, touches and requests on different instances.

Follow the [version policy](README.md#version-policy).

## Options considered
### A. Build a small Prisma adapter in identity/data (chosen)
- Pros: Matches existing storage and revocation rules.
- Cons: The team owns concurrency handling and adapter maintenance.

### Alternatives
- Why not: A packaged adapter reduces custom code, but its [TTL defaults](https://github.com/voxpelli/node-connect-pg-simple#usage) require reevaluating the approved model.

## Consequences
Concurrent saves must distinguish updates from new sessions so a late request cannot restore revoked access.

## Verification
Test restart, prolonged inactivity, cleanup, concurrent writes and revocation across two instances. Race sign-out and password reset against in-flight saves. Neither may recreate revoked access. Verify no raw session ID is stored.

## Revisit when
Session load or changes to the store contract affect correctness.
