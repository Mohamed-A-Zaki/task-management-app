# PRD-337: Subtask access follows the parent throughout a move

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-014](../features/FEAT-014-subtasks-and-checklists.md)
- **Related:** [PRD-056](PRD-056-private-boundaries.md), [PRD-308](PRD-308-r1-primary-list-access.md), [PRD-075](PRD-075-location-moves.md), [PRD-102](PRD-102-move-status-mapping.md), [PRD-104](PRD-104-subtask-fields.md), [PRD-105](PRD-105-subtask-depth.md), [PRD-106](PRD-106-subtask-count.md), supersedes [PRD-226](PRD-226-subtree-move.md) for R1

## Context
Children share the parent location. A partial move could disclose restricted work.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Subtasks share their parent's home List and effective permissions. As an exception to ordinary child sharing, no descendant grant can expand the parent's audience. Moving or reparenting needs full source rights, destination creation rights, authority over the branch and confirmation of wider access. Reject cycles, invalid status maps, excess depth or count before moving any node. Recheck grants, assignees and followers throughout the tree and remove ineligible recipients.

## Consequences
A branch cannot move partially or widen access through a child.

## Acceptance criteria
- **Given** a three-level branch enters a private List, **When** all states map, **Then** every child follows and former readers lose access.
- **Given** the new parent is inside the branch, **When** the move is requested, **Then** the tree stays intact.
- **Given** one child fails status validation, **When** the parent is moved, **Then** no node changes location.
- **Given** a private parent excludes a reader, **When** a child-only grant would add them, **Then** the grant cannot expand access.
