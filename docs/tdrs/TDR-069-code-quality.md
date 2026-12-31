# TDR-069: Enforce module boundaries with ESLint and format with Prettier

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
Both projects must preserve the approved dependency direction. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 74](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use ESLint and Prettier with enforced module boundaries and Conventional Commits. Apply the [architecture rules](../../ref/ARCHITECTURE.md) independently in each project. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Enforce module boundaries with ESLint and format with Prettier (chosen)
- Pros: Automated checks detect dependency drift.
- Cons: Rules require maintenance as modules evolve.

### B. Alternative
- Why not: Manual review can discuss intent but misses repeated mechanical violations.

## Consequences
Rules require maintenance as modules evolve. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Verify a forbidden import fails lint, formatting drift fails the check and both clean projects pass independently.

## Revisit when
Module boundaries change or lint rules allow forbidden dependencies.
