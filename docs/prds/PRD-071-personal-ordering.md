# PRD-071: Dragging siblings changes only the user's own order

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-009](../features/FEAT-009-spaces-and-folders.md)
- **Related:** [PRD-068](PRD-068-folder-hierarchy.md), [PRD-070](PRD-070-location-visibility.md), [PRD-072](PRD-072-personal-favorites.md)

## Context
Colleagues prioritize different projects. Reordering navigation must not relocate work for others.

## Options offered and your choice
**Question:** Approve the seven Space and folder decisions, including personal ordering and counting active Spaces only?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Approve and write these proposals so one person's ordering does not change colleagues' work | Yes | Yes |
| B | Approve with a shared order managed by users with full permission | | |
| C | Change something else | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
Users can drag accessible sibling locations into their preferred order under the same parent. This order is personal. Changing the parent is a move under [FEAT-010](../features/FEAT-010-lists-and-lifecycle.md).

## Consequences
Reordering changes neither shared structure nor permissions.

## Acceptance criteria
- **Given** two users with the same visible Folders, **When** one drags the last Folder to the first position, **Then** only that user's order changes.
- **Given** a single visible location, **When** the user drops it back in place, **Then** the hierarchy is unchanged.
- **Given** a different destination parent, **When** the user drags a location across parents, **Then** personal ordering cannot bypass move checks.
