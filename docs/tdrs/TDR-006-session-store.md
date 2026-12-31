# TDR-006: Store sessions in PostgreSQL

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-011](../prds/PRD-011-session-duration.md), [PRD-204](../prds/PRD-204-password-recovery.md)

## Context
Part of the [approved authentication replacement](TDR-001-passport.md). R1 uses a NestJS backend for [registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). Session lookups add database traffic.

## Options offered and your choice
**Question:** Approve the change?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Approve the full proposal and record the new technical decision | Yes | Yes |
| B | Approve NestJS and Passport and discuss the remaining details individually | | |
| C | Modify some choices | | |
| D | Not decided yet | | |

**Outcome:** Approved as part of option A. The comparison below explains the technical trade-off.

## Decision
Store sessions in PostgreSQL. Use the latest stable compatible dependencies at project start after documentation and license review, pinned in the backend npm lockfile.

## Options considered
### Chosen approach
- Pros: Durable records support account-wide invalidation.
- Cons: Session lookups add database traffic.

### Alternative
- Why not: Redis has low latency but adds separate persistence and eviction concerns.

## Consequences
Persist application sessions in PostgreSQL independently of any provider schema. Support revocation by user.

## Verification
Restart API and storage, run cleanup after prolonged inactivity, then revoke all sessions and attempt replay on two instances.

## Revisit when
Measured session traffic saturates the database.
