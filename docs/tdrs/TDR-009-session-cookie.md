# TDR-009: Use HttpOnly, Secure and SameSite session cookies

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-011](../prds/PRD-011-session-duration.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
Part of the [approved authentication replacement](TDR-001-passport.md). R1 uses a NestJS backend for [registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). Browser cross-site behavior requires integration testing.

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
Use HttpOnly, Secure and SameSite session cookies. Use the latest stable compatible dependencies at project start after documentation and license review, pinned in the backend npm lockfile.

## Options considered
### Chosen approach
- Pros: The identifier stays outside application JavaScript.
- Cons: Browser cross-site behavior requires integration testing.

### Alternative
- Why not: Browser script storage is convenient for API clients but exposes the credential to scripts.

## Consequences
Transport the session identifier in a Secure, HttpOnly cookie with an explicit SameSite policy compatible with the Google callback.

## Verification
Inspect Set-Cookie over HTTPS, test Google return, cross-site request protection and logout cookie clearing.

## Revisit when
Deployment changes the site boundary.
