# TDR-013: Run a modular monolith with separate entry points

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-009](../prds/PRD-009-verification-link-lifecycle.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
Authentication requests and verification delivery have different execution needs. This supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline is [technical decision 3](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Keep one backend codebase with independent API, realtime and worker entry points under the existing [architecture](../../ref/ARCHITECTURE.md).

## Options considered
### A. Run a modular monolith with separate entry points (chosen)
- Pros: Domain rules stay in one codebase.
- Cons: Changes may affect multiple processes.

### B. Alternative
- Why not: Microservices allow independent ownership but add network and deployment complexity.

## Consequences
Apply the [version and installation policy](README.md#version-policy) to this decision. Test startup and graceful shutdown separately for each process.

## Verification
Start each entry point independently and verify that API startup does not start a worker or realtime listener.

## Revisit when
Process isolation no longer meets measured operational needs.
