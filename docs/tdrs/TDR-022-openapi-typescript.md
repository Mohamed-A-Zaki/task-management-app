# TDR-022: Generate only TypeScript types with openapi-typescript

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-010](../prds/PRD-010-failed-sign-in-limit.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
The frontend needs response types without delegating network behavior to a generator. This supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline is [technical decision 8](../../ref/TECHNICAL.md).

## Options offered and your choice
**Question:** Which tool should generate frontend TypeScript types from openapi.json?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Use openapi-typescript for types only and write requests in the frontend | Yes | Yes |
| B | Use Orval to generate types, requests and TanStack Query integration | | |
| C | Not decided yet | | |

**Outcome:** Approved, option A.

## Decision
Install openapi-typescript as a frontend dev dependency. From frontend/ run `npx openapi-typescript ../backend/openapi.json -o src/shared/api/schema.d.ts` using the [documented CLI](https://openapi-ts.dev/cli). Write HTTP requests in the frontend and import only generated types.

## Options considered
### A. Generate only TypeScript types with openapi-typescript (chosen)
- Pros: Request behavior remains under frontend control.
- Cons: Developers maintain request wrappers.

### B. Alternative
- Why not: Orval can generate requests and query hooks but expands generated code beyond the approved type boundary.

## Consequences
Apply the [version and installation policy](README.md#version-policy) to this decision. Regenerate declarations after contract changes and review handwritten request wrappers for compatibility.

## Verification
Regenerate twice from the same contract and verify a clean second diff, no generated runtime client and a passing frontend type check.

## Revisit when
Schema changes can no longer be represented by the generator.
