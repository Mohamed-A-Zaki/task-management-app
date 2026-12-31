# TDR-005: Manage server sessions with express-session

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-008](../prds/PRD-008-pending-access.md), [PRD-011](../prds/PRD-011-session-duration.md), [PRD-014](../prds/PRD-014-sign-in-completion.md), [PRD-204](../prds/PRD-204-password-recovery.md)

## Context
Part of the [approved authentication replacement](TDR-001-passport.md). R1 uses a NestJS backend for [registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). Browser persistence and store expiration need separate checks.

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
Manage server sessions with express-session. Use the latest stable compatible dependencies at project start after documentation and license review, pinned in the backend npm lockfile.

## Options considered
### Chosen approach
- Pros: Server-side state supports revocation.
- Cons: Browser persistence and store expiration need separate checks.

### Alternative
- Why not: Self-contained bearer tokens reduce reads but complicate immediate revocation.

## Consequences
Create an authenticated session only after all required checks. Rotate the identifier on sign-in. Configure no application age or inactivity cutoff.

## Verification
Advance clocks past cookie renewal and store cleanup cycles for active and idle users. Test browser restart, logout replay and reset across devices. Reject any implicit timeout. Browser cookie loss is distinct from server expiry.

## Revisit when
Middleware imposes a mandatory expiry.
