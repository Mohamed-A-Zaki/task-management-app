# TDR-055: Make consumers idempotent and retain failed work

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-009](../prds/PRD-009-verification-link-lifecycle.md), [PRD-204](../prds/PRD-204-password-recovery.md)

## Context
A relay can redeliver after a timeout. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 35](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Apply architecture rule 12 to each consumer with idempotent processing, retries and a failed queue. Check current link validity before retrying mail. Never restore a superseded credential. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Make consumers idempotent and retain failed work (chosen)
- Pros: Retries can recover from transient failures.
- Cons: Duplicate handling requires durable evidence of prior work.

### B. Alternative
- Why not: Discarding failures avoids duplicates but loses legitimate requests.

## Consequences
Duplicate handling requires durable evidence of prior work. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Deliver an event twice, retry after a resend and exhaust retries with a simulated provider failure. Inspect the failed queue without exposing credentials.

## Revisit when
Retries cause duplicate external effects.
