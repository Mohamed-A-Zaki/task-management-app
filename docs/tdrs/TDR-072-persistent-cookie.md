# TDR-072: Renew persistent authentication cookies within browser limits

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-385](../prds/PRD-385-protected-access.md), [PRD-011](../prds/PRD-011-session-duration.md), [TDR-009](TDR-009-session-cookie.md), [TDR-047](TDR-047-csrf-sessions.md), [TDR-048](TDR-048-cookie-lax.md), [TDR-071](TDR-071-prisma-session-store.md)

## Context
The server cannot authenticate a browser that has lost its session credential. This applies to [R1 Project Foundation](../features/FEAT-063-project-foundation.md).

## Options offered and your choice
**Question:** What happens when the browser loses the cookie?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Renew a persistent cookie for up to 400 days and require sign-in if lost | Yes | Yes |
| B | Use a browser-session cookie | No | No |
| C | Revisit the session duration requirement before choosing | No | No |
| D | Not decided yet | No | No |

## Decision
For authenticated sessions, renew the cookie on use with a maximum lifetime of 400 days per renewal, subject to [browser limits](https://developer.chrome.com/blog/cookie-max-age-expires). Keep Secure, HttpOnly and SameSite=Lax. Maintain CSRF protection. Never apply this persistent lifetime to pre-authentication state. Missing or invalid cookies require fresh sign-in. Do not invalidate server sessions merely due to age or inactivity.

Follow the [version policy](README.md#version-policy).

## Options considered
### A. Renew a persistent cookie for up to 400 days and require sign-in if lost (chosen)
- Pros: Supports return visits after browser restart.
- Cons: Browser policies can shorten persistence. Loss of a cookie does not revoke the server record.

### Alternatives
- Why not: A browser-session cookie is simpler but can lose access on close. Revisiting the product rule could align timeouts but would change the approved scope.

## Consequences
Test browser persistence separately from server revocation. A browser can discard its cookie before the requested lifetime.

## Verification
Check flags and renewal using a controlled clock. Verify restart with a retained cookie, browser deletion, a shorter browser limit, and sign-out followed by replay. A missing cookie cannot restore access.

## Revisit when
Browser policy changes or the approved persistence requirement changes.
