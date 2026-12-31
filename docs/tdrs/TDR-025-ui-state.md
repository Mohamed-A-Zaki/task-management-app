# TDR-025: Use Zustand for shared UI state

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-008](../prds/PRD-008-pending-access.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
Controls and dialogs can live in different components. This decision applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline comes from [technical decision 14](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Keep shared UI state such as modal visibility in feature Zustand stores. Keep triggers separate from dialogs and leave server state in [TanStack Query](TDR-024-server-state.md). Follow the [version policy](README.md#version-policy).

## Options considered
### A. Use Zustand for shared UI state (chosen)
- Pros: Distant controls can coordinate without prop drilling.
- Cons: Stores need explicit reset boundaries.

### B. Alternative
- Why not: React Context avoids another dependency but requires provider coordination across triggers and dialogs.

## Consequences
Keep credentials, server records and authentication authority out of UI stores.

## Verification
Open and dismiss a dialog from separate components, sign out and verify that the next user inherits no open dialog or credentials.

## Revisit when
UI stores duplicate server data or leak across sessions.
