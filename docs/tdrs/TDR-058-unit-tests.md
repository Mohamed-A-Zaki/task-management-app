# TDR-058: Use Vitest for unit tests

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-009](../prds/PRD-009-verification-link-lifecycle.md), [PRD-010](../prds/PRD-010-failed-sign-in-limit.md), [PRD-204](../prds/PRD-204-password-recovery.md)

## Context
Time boundaries need deterministic tests. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 61](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use Vitest for isolated frontend and backend behavior with controlled clocks where appropriate. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Use Vitest for unit tests (chosen)
- Pros: Boundary cases run quickly.
- Cons: Unit tests cannot establish storage semantics.

### B. Alternative
- Why not: End-to-end-only coverage exercises the whole flow but makes boundary failures harder to diagnose.

## Consequences
Unit tests cannot establish storage semantics. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Test exact deadlines, a fifth failure and account recovery branching without wall-clock sleeps.

## Revisit when
The test runner loses compatibility with either build.
