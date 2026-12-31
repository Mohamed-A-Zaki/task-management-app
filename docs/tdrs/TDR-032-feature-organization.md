# TDR-032: Organize frontend code by feature

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-008](../prds/PRD-008-pending-access.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
Registration combines UI, validation and API interactions. This decision applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline comes from [technical decision 25](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Follow [architecture section 6.1](../../ref/ARCHITECTURE.md). Keep auth UI in feature components, behavior in hooks, requests and query keys in services, and shared UI state in stores. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Organize frontend code by feature (chosen)
- Pros: Changes to authentication behavior stay close to their callers.
- Cons: Shared abstractions require careful ownership.

### B. Alternative
- Why not: Global folders by file type simplify small projects but scatter related changes as features grow.

## Consequences
Compose peer features in route pages through slots. Keep shared primitives free of feature imports.

## Verification
Inspect imports for peer-feature coupling and verify presentation components do not fetch data directly.

## Revisit when
Multiple features need the same behavior and ownership is unclear.
