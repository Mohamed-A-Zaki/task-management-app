# PRD-053: Confirmed deletion removes the group without deleting work

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-006](../features/FEAT-006-teams.md)
- **Related:** [PRD-047](PRD-047-team-administration.md), [PRD-051](PRD-051-team-assignments.md), [PRD-052](PRD-052-team-removal.md)

## Context
A team may dissolve while its projects continue. Removing it must preserve work and individually granted rights.

## Options offered and your choice
Confirmed deletion removes group assignments and grants while preserving work and independent rights. Assumed default, confirmed by the user in the summary.

## Decision
An Owner or Admin must confirm team deletion. Confirmation removes the team, its group assignments and its permission grants. Tasks, comments, individual assignments and independent permissions remain.

## Consequences
Users whose only access came from the deleted group lose that access. Deleting a team does not remove anyone from the workspace.

## Acceptance criteria
- **Given** a team assigned to tasks, comments and checklist items, **When** an Admin confirms deletion, **Then** group assignments disappear and the work remains.
- **Given** an item with both team and individual assignments, **When** the Owner deletes the team, **Then** individual assignments and independent permissions remain.
- **Given** a team with exclusive access grants, **When** the Owner confirms deletion, **Then** those grants cease to apply.
- **Given** a pending deletion, **When** the Admin cancels, **Then** the team, assignments and permissions remain intact.
- **Given** an ordinary Member, **When** they attempt deletion, **Then** the team remains unchanged.
