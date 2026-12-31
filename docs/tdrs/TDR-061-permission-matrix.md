# TDR-061: Test each endpoint against roles and workspace boundaries

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-004](../prds/PRD-004-email-verification.md), [PRD-008](../prds/PRD-008-pending-access.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
A successful login does not imply resource access. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 64](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Maintain the role-by-endpoint matrix under backend/test/permissions. Include unauthenticated and pending cases where applicable and exercise tenant isolation. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Test each endpoint against roles and workspace boundaries (chosen)
- Pros: New endpoints have visible coverage requirements.
- Cons: The matrix grows with roles and routes.

### B. Alternative
- Why not: Happy-path tests require fewer fixtures but miss denied access.

## Consequences
The matrix grows with roles and routes. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Compare the route inventory with matrix entries and demonstrate allowed, denied and foreign-workspace cases with no unauthorized writes.

## Revisit when
Roles or endpoint inventory change.
