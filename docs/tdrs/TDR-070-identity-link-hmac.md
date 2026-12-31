# TDR-070: Derive identity mail tokens with HMAC

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-009](../prds/PRD-009-verification-link-lifecycle.md), [PRD-204](../prds/PRD-204-password-recovery.md), [TDR-053](TDR-053-encryption-boundaries.md), [TDR-054](TDR-054-transactional-outbox.md), [TDR-055](TDR-055-consumer-retries.md)

## Context
For [R1 sign-in](../features/FEAT-001-registration-and-sign-in.md), the worker must reproduce a link after commit while [the verification token rule](../DATABASE.md#db-019) permits only the token digest in storage. A delayed job must never send a replacement credential.

## Options offered and your choice
**Question:** How should the worker reproduce verification and reset links?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Derive the token again using HMAC and a secret key | Yes | Yes |
| B | Temporarily encrypt the link in the outbox and delete it after sending | No | No |
| C | Not decided yet | No | No |

## Decision
Use a standard [HMAC](https://www.rfc-editor.org/rfc/rfc2104) implementation with a dedicated server secret under [TDR-052](TDR-052-secret-storage.md). Follow the [version policy](README.md#version-policy). The issuer and worker use identical, unambiguous encoding of the purpose, user ID and unique issuance event ID. Each new issue or resend has a fresh event ID. Retries preserve it.

Atomically save the token digest and outbox event with non-secret derivation metadata, including a key version. Queue only an event reference. Before each send, derive from that original event and require a matching current digest, purpose, owner and unexpired row. Reject stale or consumed work. Never substitute a newer event. Build the link in memory using the trusted application origin. Keep tokens and links out of persisted application state, logs and failed jobs.

Redemption requires atomic consumption of the current unexpired digest. HMAC alone does not authorize redemption. Preserve the [single-use and expiry rules](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html).

## Options considered
### A. Derive the token again using HMAC and a secret key (chosen)
- Pros: Retries reproduce the same credential without persisting a recoverable link.
- Cons: Key access and rotation must be coordinated across issuer and worker.

### B. Temporarily encrypt the link in the outbox and delete it after sending
- Pros: The worker can recover the original message directly.
- Cons: Recoverable credentials require cleanup after failures and in retained copies.
- Why not: This conflicts with the approved digest-only storage boundary.

## Consequences
Keep prior key versions available for outstanding retries during normal rotation. Fail closed if a required key is missing. Never reissue a token from a retry.

## Verification
Test both purposes, duplicate delivery, key rotation, missing keys, resend followed by delayed delivery, address correction, expiry and concurrent redemption. Verify only one redemption succeeds and inspect stored events, queues and telemetry for raw links.

## Revisit when
The worker trust boundary changes or key rotation cannot preserve valid retries.
