# TDR-033: Use WCAG 2.1 AA as the accessibility baseline

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-008](../prds/PRD-008-pending-access.md), [PRD-014](../prds/PRD-014-sign-in-completion.md), [PRD-236](../prds/PRD-236-inclusive-use.md)

## Context
Registration and sign-in must remain usable with assistive technology. This decision applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline comes from [technical decision 75](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Apply [WCAG 2.1 AA](https://www.w3.org/TR/WCAG21/) and the shared usability checks to both Arabic and English flows. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Use WCAG 2.1 AA as the accessibility baseline (chosen)
- Pros: A shared baseline makes acceptance reproducible.
- Cons: Manual keyboard and assistive technology checks take time.

### B. Alternative
- Why not: Automated checks alone are fast but cannot establish usable focus order or error announcements.

## Consequences
Record automated results and manual evidence for each applicable flow. Treat missing evidence as unverified.

## Verification
Complete registration, verification and sign-in using keyboard and screen reader in both languages. Check focus, contrast, error announcements, zoom and reflow against applicable criteria.

## Revisit when
The approved accessibility standard or supported environments change.
