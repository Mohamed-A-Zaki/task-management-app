# TDR-047: Bind CSRF tokens to server sessions

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-007](../prds/PRD-007-google-linking.md), [PRD-008](../prds/PRD-008-pending-access.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
Login itself needs protection before an authenticated session exists. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 51](../../ref/TECHNICAL.md).

## Options offered and your choice
**Question:** How should state-changing requests including login be protected from CSRF?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Server-session token, temporary login session and origin checks | Yes | Yes |
| B | Signed session-bound double-submit cookie and header with origin checks | | |
| C | Not decided yet | | |

**Outcome:** Approved, option A.

## Decision
Use the [synchronizer token pattern](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) and origin validation for state-changing browser requests. Bind login to a temporary pre-session, discard it after authentication and issue fresh session and token state. Handle OAuth return through [state validation](TDR-049-google-return.md). Follow the [version policy](README.md#version-policy).

## Options considered
### A. Bind CSRF tokens to server sessions (chosen)
- Pros: Protection works before and after login.
- Cons: Session rotation requires token refresh.

### B. Alternative
- Why not: Signed double-submit tokens avoid server token storage but add signature management.

## Consequences
Session rotation requires token refresh. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Reject missing, cross-session and stale tokens and untrusted origins. Confirm the pre-session cannot authorize protected requests after login.

## Revisit when
The application moves to a stateless authentication model.
