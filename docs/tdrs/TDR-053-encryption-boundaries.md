# TDR-053: Protect transport, recoverable secrets and backups

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-009](../prds/PRD-009-verification-link-lifecycle.md), [PRD-011](../prds/PRD-011-session-duration.md), [PRD-204](../prds/PRD-204-password-recovery.md)

## Context
Some secrets must be retrieved while others only need comparison. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 53](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use TLS for transport, application encryption for recoverable integration credentials and encryption for backups. Follow the [database rules](../../ref/DATABASE.md) for hashing verification-only secrets and the [password decision](TDR-004-argon2id.md) for passwords. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Protect transport, recoverable secrets and backups (chosen)
- Pros: A storage copy does not expose readable integration credentials.
- Cons: Key loss can prevent recovery.

### B. Alternative
- Why not: Disk encryption is transparent but cannot protect exported logical records by itself.

## Consequences
Key loss can prevent recovery. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Verify TLS through the proxy path, inspect stored test values and restore an encrypted backup in isolation using authorized keys.

## Revisit when
The key custody or recovery model changes.
