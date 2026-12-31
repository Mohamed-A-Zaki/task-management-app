# TDR-002: Use Passport Local for email and password

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-001](../prds/PRD-001-one-account-per-email.md), [PRD-014](../prds/PRD-014-sign-in-completion.md), [PRD-003](../prds/PRD-003-password-minimum.md), [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-010](../prds/PRD-010-failed-sign-in-limit.md)

## Context
Part of the [approved authentication replacement](TDR-001-passport.md). R1 uses a NestJS backend for [registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). Error handling and throttling need explicit integration.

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
Use Passport Local for email and password. Use the latest stable compatible dependencies at project start after documentation and license review, pinned in the backend npm lockfile.

## Options considered
### Chosen approach
- Pros: The strategy isolates credential checks.
- Cons: Error handling and throttling need explicit integration.

### Alternative
- Why not: A controller-only check needs fewer dependencies but duplicates authentication plumbing.

## Consequences
Map the email field to the local strategy. Return a verified principal to Identity before any session is issued.

## Verification
Test valid credentials, unknown email, wrong password and throttling with identical failure responses where required.

## Revisit when
The credential identifier changes.
