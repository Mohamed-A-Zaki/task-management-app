# TDR-023: Define TanStack Router routes in TypeScript

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-008](../prds/PRD-008-pending-access.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
A direct link may arrive before sign-in is complete. This decision applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline comes from [technical decision 12](../../ref/TECHNICAL.md).

## Options offered and your choice
**Question:** How should TanStack Router pages be organized?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | File-based routing with the Vite plugin generating a tree from src/routes | Yes |  |
| B | Code-based routing with manual TypeScript routes and no generation | | Yes |
| C | Not decided yet | | |

**Outcome:** Approved, option B.

## Decision
Compose the [route tree in TypeScript](https://tanstack.com/router/latest/docs/routing/code-based-routing) under `src/app/` with explicit parent relationships and `addChildren`. Keep thin page components in `src/routes/`. Do not generate the route tree or use a file-routing plugin. Follow the [version policy](README.md#version-policy).

## Options considered
### B. Define TanStack Router routes in TypeScript (chosen)
- Pros: Route registration is explicit and independent of file names.
- Cons: New pages require manual registration.

### A. Alternative
- Why not: File-based routing automates registration but introduces a generated tree the user declined.

## Consequences
Navigation checks complement the [server guards](TDR-007-route-guards.md). Server authorization remains authoritative.

## Verification
Build from a clean checkout without route generation. Follow a protected deep link while pending and verify that no workspace content renders. Check back navigation after sign-out.

## Revisit when
Unregistered pages repeatedly escape route tests.
