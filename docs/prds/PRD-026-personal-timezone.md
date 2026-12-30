# PRD-026: The personal timezone determines the local end of a due date

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-003](../features/FEAT-003-personal-profile.md)
- **Related:** [PRD-027](PRD-027-timezone-prompts.md), [PRD-028](PRD-028-clock-format.md), [PRD-029](PRD-029-date-format.md)

## Context
People in different regions can see different local days. Date-only tasks need a consistent cutoff for each viewer.

## Options offered and your choice
The language and due-date rules come from the [business description](../../ref/BUSINESS.md). The initial timezone comes from the device. Assumed default, confirmed by the user in the summary.

## Decision
The timezone starts with the device timezone and can be changed by the user. A date-only task outside Done and Closed becomes overdue when its due day ends in the viewer's selected timezone.

## Consequences
Two viewers can cross the same date-only deadline at different instants.

## Acceptance criteria
- **Given** a first visit with a known device timezone, **When** the user opens preferences, **Then** the device timezone is selected.
- **Given** an active date-only task, **When** the selected zone still shows the due date, **Then** the task is not overdue.
- **Given** the same active task, **When** the next local day begins, **Then** the task is overdue.
- **Given** a Done or Closed task, **When** the local due day ends, **Then** the task is not marked overdue.
