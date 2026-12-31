# TDR-012: Keep frontend and backend independent

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
The browser and API have different deployment lifecycles. This supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline is [technical decision 2](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Keep frontend/ and backend/ as independent npm projects in the same repository without root workspace orchestration.

## Options considered
### A. Keep frontend and backend independent (chosen)
- Pros: Each side builds and deploys separately.
- Cons: Contract changes need coordination.

### B. Alternative
- Why not: An npm workspace simplifies cross-project scripts but couples dependency installation.

## Consequences
Apply the [version and installation policy](README.md#version-policy) to this decision. Exchange the exported contract across the project boundary instead of importing backend source.

## Verification
Build each directory in isolation with its required generated artifacts and no root node_modules.

## Revisit when
Builds require a shared source package.
