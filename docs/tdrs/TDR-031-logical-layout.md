# TDR-031: Use logical CSS properties for RTL and LTR

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-008](../prds/PRD-008-pending-access.md), [PRD-023](../prds/PRD-023-interface-language.md), [PRD-236](../prds/PRD-236-inclusive-use.md)

## Context
Arabic forms contain left-to-right addresses and codes. This decision applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline comes from [technical decision 15](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Set document direction from the active language. Use logical spacing, alignment and positioning utilities such as `ms-`, `pe-`, `start-` and `text-start`. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Use logical CSS properties for RTL and LTR (chosen)
- Pros: One layout supports both reading directions.
- Cons: Directional icons and mixed text still need explicit treatment.

### B. Alternative
- Why not: Separate mirrored stylesheets allow custom layouts but double the maintenance burden.

## Consequences
Mirror navigation arrows and drawer placement. Preserve email, URL and code direction. Use `dir="auto"` for user content.

## Verification
Inspect Arabic and English forms with long addresses, numeric codes and mixed-script names. Verify correct caret behavior and no horizontal clipping.

## Revisit when
A supported browser renders a required logical property incorrectly.
