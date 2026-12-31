# PRD-081: Users can undo their latest move or deletion for 30 seconds

- **Status:** Superseded by [PRD-316](PRD-316-r1-quick-undo.md)
- **Release successors:** R1 [PRD-316](PRD-316-r1-quick-undo.md), R2 [PRD-355](PRD-355-r2-all-space-activation-paths-share-the-commercial-cap.md)
- **Date:** 2026-12-30
- **Feature:** [FEAT-010](../features/FEAT-010-lists-and-lifecycle.md)
- **Related:** [PRD-073](PRD-073-active-space-limit.md), [PRD-075](PRD-075-location-moves.md), [PRD-078](PRD-078-location-trash.md), [PRD-079](PRD-079-trash-restoration-rights.md), [PRD-080](PRD-080-restoration-destination.md)

## Context
Accidental changes need a short correction window. Authorization or capacity can change after the original action.

## Options offered and your choice
**Question:** Approve the eight List, move, duplication, archive and restoration decisions with these proposals?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Approve and write the files with 30 seconds to undo, allowing time to correct mistakes | Yes | Yes |
| B | Approve with the undo period changed to 10 seconds | | |
| C | Change something else | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
For 30 seconds from completion users may undo their most recent location move or deletion. Before reversing it, recheck current permissions, location constraints and plan limits. Undoing deletion follows the same restoration authority as Trash.

## Consequences
At 30 seconds quick undo expires. Eligible users may still restore deleted work under [PRD-078](PRD-078-location-trash.md). A move does not create a Trash entry.

## Acceptance criteria
- **Given** an authorized user 29 seconds after a valid move, **When** they undo it, **Then** the location returns to its original parent with inheritance recalculated.
- **Given** a recoverable List exactly 30 seconds after deletion, **When** the user requests undo, **Then** quick undo is unavailable but authorized Trash recovery remains possible.
- **Given** a newer move follows a deletion, **When** the user invokes quick undo, **Then** only the most recent operation is targeted.
- **Given** the user's rights were revoked or the Space limit is full, **When** they attempt undo within the window, **Then** the reversal is blocked.
- **Given** a Member who deleted a Space, **When** they attempt undo after one second, **Then** only an authorized Owner or Admin can restore it.
