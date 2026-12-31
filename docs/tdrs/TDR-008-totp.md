# TDR-008: Verify TOTP in the Identity module

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-305](../prds/PRD-305-r1-authenticator-access.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
Part of the [approved authentication replacement](TDR-001-passport.md). R1 uses a NestJS backend for [registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). Identity must protect factor secrets and handle replay.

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
Verify TOTP in the Identity module. Use the latest stable compatible dependencies at project start after documentation and license review, pinned in the backend npm lockfile.

## Options considered
### Chosen approach
- Pros: Both methods share one completion gate.
- Cons: Identity must protect factor secrets and handle replay.

### Alternative
- Why not: Provider-only challenges reduce local code but cannot enforce a common application challenge.

## Consequences
Apply the same Identity challenge completion check to password and linked Google sign-in. Keep pending challenges separate from authenticated sessions.

## Verification
Test both methods with missing, invalid, cancelled and valid challenges. Verify that no protected session exists before completion.

## Revisit when
The factor policy changes.
