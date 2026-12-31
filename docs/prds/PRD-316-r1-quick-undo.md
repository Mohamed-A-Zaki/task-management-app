# PRD-316: Only the latest location move or deletion can be undone within 30 seconds

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-010](../features/FEAT-010-lists-and-lifecycle.md)
- **Related:** [PRD-075](PRD-075-location-moves.md), [PRD-078](PRD-078-location-trash.md), [PRD-314](PRD-314-r1-trash-restoration-rights.md), [PRD-315](PRD-315-r1-restoration-destination.md), supersedes [PRD-081](PRD-081-quick-undo.md) for R1

## Context
Accidental changes need a short correction window. Authorization or capacity can change after the original action.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
For 30 seconds from completion a user may undo their latest location move or deletion. Recheck current permissions and location constraints including Trash recovery authority before reversal.

## Consequences
A later operation displaces an earlier undo opportunity.

## Acceptance criteria
- **Given** an authorized user 29 seconds after a valid move, **When** they undo it, **Then** the location returns to its original parent with inheritance recalculated.
- **Given** a recoverable List exactly 30 seconds after deletion, **When** the user requests undo, **Then** quick undo is unavailable but authorized Trash recovery remains possible.
- **Given** a newer move follows a deletion, **When** the user invokes quick undo, **Then** only the most recent operation is targeted.
- **Given** the user's rights were revoked, **When** they attempt undo within the window, **Then** the reversal is blocked.
- **Given** a Member who deleted a Space, **When** they attempt undo after one second, **Then** only an authorized Owner or Admin can restore it.
