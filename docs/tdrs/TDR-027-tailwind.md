# TDR-027: Style the frontend with Tailwind CSS

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-024](../prds/PRD-024-appearance-mode.md), [PRD-236](../prds/PRD-236-inclusive-use.md)

## Context
Registration controls must stay legible in both appearance modes. This decision applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline comes from [technical decision 15](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use Tailwind CSS with the existing [design system](../../ref/DESIGN-SYSTEM.md) tokens and global styles in `src/app/styles/`. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Style the frontend with Tailwind CSS (chosen)
- Pros: Shared utilities keep token usage consistent.
- Cons: Unrestricted arbitrary values can bypass the palette.

### B. Alternative
- Why not: CSS Modules isolate selectors but require separate conventions for each utility and token.

## Consequences
Use semantic colors for fields, focus and error states. Apply [logical layout utilities](TDR-031-logical-layout.md).

## Verification
Render valid, focused and invalid fields in light and dark modes and compare computed colors and spacing with the approved tokens.

## Revisit when
Required tokens cannot be expressed consistently in the supported Tailwind release.
