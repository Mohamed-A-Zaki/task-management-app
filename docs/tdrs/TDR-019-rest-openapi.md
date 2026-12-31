# TDR-019: Publish a versioned REST contract with OpenAPI

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-010](../prds/PRD-010-failed-sign-in-limit.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
The browser and backend ship independently. This supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline is [technical decision 8](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Expose REST under `/api/v1` and export the backend contract to `backend/openapi.json` for client type generation.

## Options considered
### A. Publish a versioned REST contract with OpenAPI (chosen)
- Pros: The exported contract is reviewable across projects.
- Cons: Export drift can mislead the client.

### B. Alternative
- Why not: GraphQL enables flexible selection but adds schema and client machinery for fixed identity flows.

## Consequences
Apply the [version and installation policy](README.md#version-policy) to this decision. Regenerate the contract whenever request or response shapes change.

## Verification
Compare the exported operations with live success, challenge and generic failure responses.

## Revisit when
The contract cannot represent required interactions.
