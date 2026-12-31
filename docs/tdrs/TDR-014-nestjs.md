# TDR-014: Build the backend with NestJS

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-007](../prds/PRD-007-google-linking.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
Credential checks and sign-in completion share Identity services. This supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline is [technical decision 4](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use NestJS with a module per epic. Generate modules through the local [Nest CLI](https://docs.nestjs.com/cli/usages) using `npx nest generate module <name>` in backend/ with the architecture-approved path.

## Options considered
### A. Build the backend with NestJS (chosen)
- Pros: Guards and providers can share injected services.
- Cons: Module wiring requires explicit dependency boundaries.

### B. Alternative
- Why not: Bare Express reduces framework overhead but leaves module boundaries and injection to application code.

## Consequences
Apply the [version and installation policy](README.md#version-policy) to this decision. Keep the Identity module API independent of transport-specific controllers.

## Verification
Compile the Identity module in a test container and resolve its guard and service dependencies.

## Revisit when
The chosen runtime loses framework support.
