# TDR-007: Protect NestJS routes with Guards

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-004](../prds/PRD-004-email-verification.md), [PRD-008](../prds/PRD-008-pending-access.md), [PRD-011](../prds/PRD-011-session-duration.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
Part of the [approved authentication replacement](TDR-001-passport.md). R1 uses a NestJS backend for [registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). Route coverage requires tests.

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
Protect NestJS routes with Guards. Use the latest stable compatible dependencies at project start after documentation and license review, pinned in the backend npm lockfile.

## Options considered
### Chosen approach
- Pros: Handlers share access checks.
- Cons: Route coverage requires tests.

### Alternative
- Why not: Controller checks are explicit but easy to omit.

## Consequences
Use NestJS Guards to check authenticated session state before protected handlers. Keep authorization in the permissions module.

## Verification
Exercise protected handlers with anonymous, pending, revoked and authenticated sessions and verify workspace isolation.

## Revisit when
Another transport bypasses the guards.
