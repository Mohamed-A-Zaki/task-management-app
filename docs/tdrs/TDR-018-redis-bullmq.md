# TDR-018: Use Redis and BullMQ for queued work

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-009](../prds/PRD-009-verification-link-lifecycle.md), [PRD-204](../prds/PRD-204-password-recovery.md)

## Context
Verification and recovery delivery can outlive an HTTP request. This supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline is [technical decision 7](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use Redis for caching and BullMQ jobs with noeviction and AOF persistence. Keep durable identity state in the database.

## Options considered
### A. Use Redis and BullMQ for queued work (chosen)
- Pros: Workers can retry delivery independently.
- Cons: Memory pressure can reject writes and persistence does not guarantee exactly-once delivery.

### B. Alternative
- Why not: Synchronous SMTP removes the queue but couples request latency to mail delivery.

## Consequences
Apply the [version and installation policy](README.md#version-policy) to this decision. Monitor rejected writes and make retries safe for already completed work.

## Verification
Restart Redis and a worker with pending jobs, exercise retry and verify a superseded link cannot regain validity.

## Revisit when
Queue pressure or persistence failures violate delivery requirements.
