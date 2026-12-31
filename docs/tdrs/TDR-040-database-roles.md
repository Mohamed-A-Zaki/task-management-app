# TDR-040: Separate app, migrator and system database roles

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-008](../prds/PRD-008-pending-access.md)

## Context
Runtime traffic, schema changes and cross-workspace jobs need different privileges. This decision supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). It follows the [database conventions](../../ref/DATABASE.md), [architecture](../../ref/ARCHITECTURE.md) and [technical baseline](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use a non-owner app role subject to RLS without superuser or BYPASSRLS privileges, migrator for schema changes and a narrowly granted system role for approved cross-workspace jobs. Apply the [project version policy](README.md#version-policy).

## Options considered
### A. Separate app, migrator and system database roles (chosen)
- Pros: A runtime request cannot inherit schema ownership.
- Cons: Credentials and grants require independent maintenance.

### B. Alternative
- Why not: A single owner account simplifies setup but undermines row-level isolation.

## Consequences
Keep migration credentials out of runtime processes and grant job access only for the required operations.

## Verification
Inspect ownership, inherited privileges and role flags. Confirm app cannot alter tables or assume privileged roles and system cannot access unrelated data.

## Revisit when
A job needs broader grants or an ownership change affects RLS.
