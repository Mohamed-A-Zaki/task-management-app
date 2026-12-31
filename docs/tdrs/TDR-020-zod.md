# TDR-020: Validate API DTOs and forms with Zod

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-003](../prds/PRD-003-password-minimum.md), [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-008](../prds/PRD-008-pending-access.md)

## Context
Browser validation can be bypassed by direct requests. This supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline is [technical decision 9](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use Zod for backend DTO validation and independent frontend form schemas without importing source across projects.

## Options considered
### A. Validate API DTOs and forms with Zod (chosen)
- Pros: Both boundaries can report invalid inputs early.
- Cons: Independent schemas can drift.

### B. Alternative
- Why not: Shared schema packages reduce duplication but conflict with independent source trees.

## Consequences
Apply the [version and installation policy](README.md#version-policy) to this decision. Use the same boundary cases in frontend and backend tests.

## Verification
Run matching valid and invalid registration fixtures through both schemas and submit invalid input directly to the API.

## Revisit when
Contract tests repeatedly detect inconsistent validation.
