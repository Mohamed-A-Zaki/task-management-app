# TDR-048: Set the session cookie explicitly to SameSite=Lax

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-007](../prds/PRD-007-google-linking.md), [PRD-011](../prds/PRD-011-session-duration.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
Google redirects back from another site. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 76](../../ref/TECHNICAL.md).

## Options offered and your choice
**Question:** Which SameSite behavior should support Google sign-in?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Explicit Lax with top-level GET callback and OAuth state validation | Yes | Yes |
| B | Strict for the application session with a separate temporary Lax callback cookie | | |
| C | Not decided yet | | |

**Outcome:** Approved, option A.

## Decision
Complete [the session cookie decision](TDR-009-session-cookie.md) with explicit SameSite=Lax while retaining Secure and HttpOnly. Keep [CSRF checks](TDR-047-csrf-sessions.md) independent of this attribute. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Set the session cookie explicitly to SameSite=Lax (chosen)
- Pros: The top-level GET callback can carry the session cookie.
- Cons: Lax still allows cookies on some cross-site navigations.

### B. Alternative
- Why not: Strict with a separate transient callback cookie isolates the main cookie but adds another lifecycle.

## Consequences
Lax still allows cookies on some cross-site navigations. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Inspect Set-Cookie over HTTPS and verify Google return, an external deep link, a rejected cross-origin form submission and sign-out.

## Revisit when
The provider requires a cross-site POST callback.
