# TDR-045: Share request limits through Redis

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-009](../prds/PRD-009-verification-link-lifecycle.md), [PRD-010](../prds/PRD-010-failed-sign-in-limit.md), [PRD-204](../prds/PRD-204-password-recovery.md)

## Context
API replicas must agree on throttling. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 50](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Apply Redis limits by IP, authenticated user and workspace where those contexts exist. Keep general traffic controls separate from the [pair-specific lockout](TDR-046-login-window.md). Follow the [version policy](README.md#version-policy).

## Options considered
### A. Share request limits through Redis (chosen)
- Pros: Replicas share counters.
- Cons: Proxy trust and Redis availability affect enforcement.

### B. Alternative
- Why not: Process memory avoids network calls but splits counters across replicas.

## Consequences
Proxy trust and Redis availability affect enforcement. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Alternate requests across replicas and verify that untrusted forwarded headers cannot change the client identity and pair blocks stay isolated.

## Revisit when
Proxy topology or Redis failover changes client attribution.
