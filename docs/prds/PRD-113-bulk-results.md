# PRD-113: Bulk results distinguish successful and failed items

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-015](../features/FEAT-015-bulk-operations.md)
- **Related:** [PRD-111](PRD-111-bulk-selection.md), [PRD-112](PRD-112-bulk-updates.md)

## Context
A selection can contain both eligible and ineligible items. Users need to inspect failures without losing successful edits.

## Options offered and your choice
Approved under the user's standing instruction to follow the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-015-bulk-operations.md). No separate vote was taken.

## Decision
After a bulk operation the user sees success and failure counts covering every selected target and can identify failed items. Successful changes remain applied. Failed items retain their prior values.

## Consequences
A partial failure is distinguishable from a completely unsuccessful operation.

## Acceptance criteria
- **Given** three valid targets, **When** you apply an update, **Then** the summary shows three successes and zero failures.
- **Given** two editable targets and one that loses permission, **When** you complete the update, **Then** two changes persist and the summary identifies the one failed item.
- **Given** no target accepts the requested change, **When** you inspect the result, **Then** zero successes and all failed targets are reported.
