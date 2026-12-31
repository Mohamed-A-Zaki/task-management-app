# TDR-010: Use strict TypeScript and Node.js LTS

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
Browser forms and server handlers exchange identity data. This supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline is [technical decision 1](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use strict TypeScript in both projects and the latest compatible Node.js LTS at startup.

## Options considered
### A. Use strict TypeScript and Node.js LTS (chosen)
- Pros: Nullable identity fields require explicit handling.
- Cons: Compiler upgrades can expose errors across both projects.

### B. Alternative
- Why not: JavaScript simplifies setup but cannot enforce these contracts at compile time.

## Consequences
Apply the [version and installation policy](README.md#version-policy) to this decision. Run strict type checks separately for browser and server code.

## Verification
Inspect effective compiler settings and run both type checks with a negative nullability fixture.

## Revisit when
An LTS transition breaks a required tool.
