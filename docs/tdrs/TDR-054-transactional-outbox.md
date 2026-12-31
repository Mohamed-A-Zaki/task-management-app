# TDR-054: Commit delivery events with domain changes

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-009](../prds/PRD-009-verification-link-lifecycle.md), [PRD-204](../prds/PRD-204-password-recovery.md)

## Context
A process may stop between a database commit and queue publication. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 35](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Write each event in the same transaction as its change. Let a worker relay committed outbox events to [BullMQ](TDR-018-redis-bullmq.md). Do not enqueue directly after saving. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Commit delivery events with domain changes (chosen)
- Pros: Rolled-back changes cannot publish committed events.
- Cons: The relay adds delivery latency.

### B. Alternative
- Why not: Direct publishing avoids polling but can lose the event after a crash.

## Consequences
The relay adds delivery latency. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Roll back a verification request, then crash a relay after a successful commit. Check that only committed work is recovered and no usable link is exposed in logs.

## Revisit when
Outbox lag exceeds delivery targets.
