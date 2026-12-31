# TDR-003: Use Passport Google OAuth 2.0

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-004](../prds/PRD-004-email-verification.md), [PRD-006](../prds/PRD-006-google-verification.md), [PRD-007](../prds/PRD-007-google-linking.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
Part of the [approved authentication replacement](TDR-001-passport.md). R1 uses a NestJS backend for [registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The application must handle callback state and linking.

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
Use Passport Google OAuth 2.0. Use the latest stable compatible dependencies at project start after documentation and license review, pinned in the backend npm lockfile.

## Options considered
### Chosen approach
- Pros: Provider logic stays in a dedicated strategy.
- Cons: The application must handle callback state and linking.

### Alternative
- Why not: A direct OAuth client allows custom exchanges but requires separate NestJS integration.

## Consequences
Validate the Google callback and pass the provider identity to Identity. Never auto-link on matching email.

## Verification
Test cancellation, invalid state, unverified email, an existing password account and explicit linking.

## Revisit when
Google changes its supported flow.
