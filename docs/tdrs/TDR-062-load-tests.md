# TDR-062: Measure release performance with k6

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-010](../prds/PRD-010-failed-sign-in-limit.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
A single VPS has finite capacity. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 65](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Run k6 before release against the applicable targets in technical section 8. Separate expected throttling from successful request timings and report the tested environment. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Measure release performance with k6 (chosen)
- Pros: The release has repeatable capacity evidence.
- Cons: Results depend on realistic fixtures and infrastructure.

### B. Alternative
- Why not: Local microbenchmarks isolate functions but miss proxy and storage contention.

## Consequences
Results depend on realistic fixtures and infrastructure. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Report read and write p95, failures, concurrency and resource utilization. Record throttled requests separately and compare against the approved targets.

## Revisit when
Hosting capacity or performance targets change.
