# TDR-046: Use a Redis sorted set for each login failure window

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-010](../prds/PRD-010-failed-sign-in-limit.md)

## Context
Simultaneous failures must count separately. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 50](../../ref/TECHNICAL.md).

## Options offered and your choice
**Question:** How should Redis enforce the failure limit for each source and account pair?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Timestamp every failure in a sorted set and update the block atomically | Yes | Yes |
| B | Use an atomically maintained bounded list of the last five timestamps | | |
| C | Not decided yet | | |

**Outcome:** Approved, option A.

## Decision
Use a [sorted set](https://redis.io/docs/latest/develop/data-types/sorted-sets/) per source and account. Give each failure a unique member and time score. Atomically prune the window, record the failure and establish the block at the approved threshold. Blocked retries must not extend it. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Use a Redis sorted set for each login failure window (chosen)
- Pros: The rolling window retains exact event times.
- Cons: Per-pair keys require bounded cleanup.

### B. Alternative
- Why not: A bounded list stores fewer entries but needs explicit ordering and trimming.

## Consequences
Per-pair keys require bounded cleanup. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Run the linked boundary cases with equal timestamps, concurrent failures, two accounts and two sources. Check generic responses and expiry measured from the triggering failure.

## Revisit when
The failure window or concurrency model changes.
