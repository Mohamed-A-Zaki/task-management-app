# PRD-100: Done clears dependency blockers while Closed hides tasks by default

- **Status:** Superseded by [PRD-319](PRD-319-r1-completion-effects.md)
- **Release successors:** R1 [PRD-319](PRD-319-r1-completion-effects.md), R2 [PRD-360](PRD-360-r2-blockers-follow-completion-and-reopening.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-013](../features/FEAT-013-status-workflows.md)
- **Related:** [PRD-094](PRD-094-overdue-cutoff.md), [PRD-098](PRD-098-status-groups.md), [PRD-099](PRD-099-closed-status.md)

## Context
Completed work can still need attention from another team. Teams need to distinguish this work from tasks they have closed.

## Options offered and your choice
[Manage task statuses](https://help.clickup.com/hc/en-us/articles/6309452618647-Manage-task-statuses) describes completion effects. [PRD-094](PRD-094-overdue-cutoff.md) governs overdue calculations. Assumed default, confirmed by the user in the summary.

## Decision
A task in Done remains open, does not count as overdue and no longer blocks tasks waiting on it. A task in Closed is fully complete and hidden in List view by default. Users can show closed tasks in that view.

## Consequences
A dependent task may still be waiting on other work. Hiding a closed task does not delete it.

## Acceptance criteria
- **Given** an overdue task blocking another task, **When** you mark the blocker Done, **Then** it stays open, loses its overdue flag and no longer blocks the other task.
- **Given** two unfinished blockers, **When** you mark only one Done, **Then** the remaining blocker still applies.
- **Given** a closed task, **When** you open the default List view and then show closed tasks, **Then** the task is absent at first and appears after the change.
