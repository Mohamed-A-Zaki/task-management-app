# PRD-168: Approved weekly timesheets lock their entries

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-044](../features/FEAT-044-timesheets.md)
- **Related:** [PRD-166](PRD-166-time-entry.md), [PRD-167](PRD-167-time-corrections.md)

## Context
Recorded hours need review before billing. A rejection must allow correction.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-044-timesheets.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/27090646766231-Timesheet-approvals) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Submit a weekly timesheet for review. An authorized reviewer can approve or reject it. Rejected weeks can be corrected and resubmitted. Approval locks the included entries against further edits.

## Consequences
Approval of one week does not lock another week.

## Acceptance criteria
- **Given** a submitted week, **When** the reviewer approves, **Then** all included entries are locked.
- **Given** a rejected week, **When** the author corrects and resubmits, **Then** the revised week returns for review.
- **Given** an approved entry, **When** an Admin tries to edit its time, **Then** the approved amount remains unchanged.
