# PRD-226: A subtask tree moves as one permission boundary

- **Status:** Superseded by [PRD-337](PRD-337-r1-subtree-move.md)
- **Release successors:** R1 [PRD-337](PRD-337-r1-subtree-move.md), R2 [PRD-353](PRD-353-r2-secondary-placements-never-expand-the-home-audience.md), R2 [PRD-375](PRD-375-r2-destination-fields-apply-after-defaults-and-mapping.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-014](../features/FEAT-014-subtasks-and-checklists.md)
- **Related:** [PRD-056](PRD-056-private-boundaries.md), [PRD-060](PRD-060-primary-list-access.md), [PRD-075](PRD-075-location-moves.md), [PRD-102](PRD-102-move-status-mapping.md), [PRD-104](PRD-104-subtask-fields.md), [PRD-105](PRD-105-subtask-depth.md), [PRD-106](PRD-106-subtask-count.md), [PRD-153](PRD-153-secondary-lists.md)

## Context
Children share the parent location. A partial move could disclose restricted work.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6309958824727-Tasks-in-Multiple-Lists). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Subtasks share their parent's home List and effective permissions. A descendant grant cannot widen the parent's audience. Moving or reparenting requires full source and destination creation rights, authority over all descendants and confirmation before expanding access. Reject cycles, failed field or status mapping, excess depth or count before changing any node. Recheck assignees, followers, grants and secondary placements for the whole branch. Remove ineligible recipients and placements.

## Consequences
Old links and sessions cannot retain lost access.

## Acceptance criteria
- **Given** a three-level branch enters a private List, **When** all states map, **Then** every child follows and former readers lose access.
- **Given** the new parent is inside the branch, **When** the move is requested, **Then** the tree stays intact.
- **Given** one child fails validation, **When** the parent is moved, **Then** no node changes location.
