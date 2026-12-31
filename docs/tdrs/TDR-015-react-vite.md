# TDR-015: Build a React SPA with Vite

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-008](../prds/PRD-008-pending-access.md)

## Context
Registration includes editable pending states. This supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline is [technical decision 10](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use React with the Vite TypeScript template in frontend/ for the application SPA.

## Options considered
### A. Build a React SPA with Vite (chosen)
- Pros: Forms can transition between states without full page reloads.
- Cons: Initial access depends on JavaScript delivery.

### B. Alternative
- Why not: Server rendering improves first HTML delivery but adds runtime rendering infrastructure for the application.

## Consequences
Apply the [version and installation policy](README.md#version-policy) to this decision. Serve application routes with SPA fallback while keeping API paths separate.

## Verification
Build the production bundle and exercise registration and a direct reload of the pending view under SPA fallback.

## Revisit when
Initial rendering misses the agreed performance target.
