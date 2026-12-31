# TDR-029: Connect React Hook Form to Zod validation

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-003](../prds/PRD-003-password-minimum.md), [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-008](../prds/PRD-008-pending-access.md)

## Context
Registration and correction forms need field-level feedback without storing secrets globally. This decision applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline comes from [technical decision 16](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use React Hook Form for form state and connect validation to the independent frontend schemas in [TDR-020](TDR-020-zod.md). Follow the [version policy](README.md#version-policy).

## Options considered
### A. Connect React Hook Form to Zod validation (chosen)
- Pros: Field errors and submission state stay local to the form.
- Cons: Server errors must be mapped to the correct field or form summary.

### B. Alternative
- Why not: Controlled React fields avoid a form library but duplicate dirty, error and submission tracking.

## Consequences
Keep form behavior in feature hooks. Preserve independent backend validation and associate each error with its input.

## Verification
Submit blank and invalid values, correct them, simulate a server rejection and verify translated errors and keyboard focus.

## Revisit when
Form state repeatedly diverges from validation results.
