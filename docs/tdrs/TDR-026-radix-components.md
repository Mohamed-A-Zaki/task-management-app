# TDR-026: Use shadcn/ui with Radix UI primitives

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-008](../prds/PRD-008-pending-access.md), [PRD-236](../prds/PRD-236-inclusive-use.md)

## Context
Interactive controls need consistent keyboard behavior in both directions. This decision applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline comes from [technical decision 15](../../ref/TECHNICAL.md).

## Options offered and your choice
**Question:** Which primitive library should power interactive shadcn/ui components?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Radix UI for dialogs, menus and focus management | Yes | Yes |
| B | Base UI for render-based composition instead of asChild | |  |
| C | Not decided yet | | |

**Outcome:** Approved, option A.

## Decision
Use Radix as the primitive library for shadcn/ui. Generate components under `src/shared/components/ui/` using the [shadcn CLI](https://ui.shadcn.com/docs/cli) and the approved design tokens. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Use shadcn/ui with Radix UI primitives (chosen)
- Pros: Dialog focus management and keyboard interaction are reusable.
- Cons: Generated source needs review when the registry changes.

### B. Alternative
- Why not: Base UI also supports composition and RTL but uses a different render API from the selected Radix approach.

## Consequences
From the existing frontend project use `npx --yes shadcn@<version> init --base radix --rtl --yes` and `npx --yes shadcn@<version> add <component> --yes`. Substitute the reviewed version under [TDR-021](TDR-021-cli-pinning.md) and the approved component name. Check aliases and style paths before adding components.

## Verification
Inspect the generated imports and destination. Open a dialog by keyboard in both directions, dismiss it and verify focus returns to its trigger.

## Revisit when
Registry output stops supporting the chosen primitives or RTL.
