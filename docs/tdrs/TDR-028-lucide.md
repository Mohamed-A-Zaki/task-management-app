# TDR-028: Use Lucide for interface icons

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-236](../prds/PRD-236-inclusive-use.md)

## Context
Icon-only controls must remain understandable without visual cues. This decision applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline comes from [design system section 7](../design-system/iconography.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use Lucide icons with the approved sizes, stroke and currentColor rules from the [design system](../design-system/iconography.md). Follow the [version policy](README.md#version-policy).

## Options considered
### A. Use Lucide for interface icons (chosen)
- Pros: A common stroke and sizing model keeps controls consistent.
- Cons: Some semantic concepts may have no exact glyph.

### B. Alternative
- Why not: Custom SVGs offer precise artwork but require separate maintenance and sizing checks.

## Consequences
Provide translated accessible names and tooltips for icon-only buttons. Hide decorative icons from assistive technology.

## Verification
Inspect the accessible name of each icon-only control in Arabic and English and verify decorative icons are not announced twice.

## Revisit when
A required concept cannot be conveyed by the available icons.
