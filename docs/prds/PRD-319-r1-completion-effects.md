# PRD-319: Done stays open while Closed is hidden by default

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-013](../features/FEAT-013-status-workflows.md)
- **Related:** [PRD-094](PRD-094-overdue-cutoff.md), [PRD-098](PRD-098-status-groups.md), [PRD-099](PRD-099-closed-status.md), supersedes [PRD-100](PRD-100-completion-effects.md) for R1

## Context
Completed work can still need attention from another team. Teams need to distinguish this work from tasks they have closed.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Done tasks remain open without being overdue. Closed tasks are fully complete and hidden by default in List view. Users can display closed tasks again.

## Consequences
Readers may include completed work without reopening it.

## Acceptance criteria
- **Given** a closed task, **When** you open the default List view and then show closed tasks, **Then** the task is absent at first and appears after the change.
- **Given** an overdue task, **When** it moves to Done, **Then** it remains open without an overdue flag.
- **Given** closed tasks are hidden, **When** a reader enables their display, **Then** readable closed tasks return.
