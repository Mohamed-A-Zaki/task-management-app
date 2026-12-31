# PRD-353: Secondary placements never expand the home audience

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-035](../features/FEAT-035-multiple-lists.md)
- **Related:** [PRD-308](PRD-308-r1-primary-list-access.md), [PRD-337](PRD-337-r1-subtree-move.md), [PRD-338](PRD-338-r1-task-conversion.md), [PRD-341](PRD-341-r1-personal-queue.md), [PRD-153](PRD-153-secondary-lists.md), [PRD-258](PRD-258-placement-rights.md), supersedes [PRD-060](PRD-060-primary-list-access.md), [PRD-226](PRD-226-subtree-move.md), [PRD-227](PRD-227-task-conversion.md), [PRD-242](PRD-242-personal-queue.md) for R2

## Context
A task can appear in multiple Lists. A secondary placement must not expose private work or change existing rights.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Additional placements including personal placements cannot grant or reduce rights. Preserve valid placements on conversion. Recheck every placement when a branch changes parent and remove ineligible ones. Only the home List supplies inherited access.

## Consequences
Removing an invalid placement leaves the underlying task in its home List.

## Acceptance criteria
- **Given** a valid secondary placement, **When** the task becomes a child, **Then** the valid placement remains.
- **Given** one branch member loses eligibility, **When** the branch moves, **Then** that placement is removed.
- **Given** a secondary reader lacks home rights, **When** the secondary List opens, **Then** the task is absent.
