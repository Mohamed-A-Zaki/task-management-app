# PRD-167: Only administrators may edit another person's unlocked time

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-043](../features/FEAT-043-time-tracking.md)
- **Related:** [PRD-041](PRD-041-membership-administration.md)

## Context
Billing records need accountable corrections. Ownership does not override approval locks.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-043-time-tracking.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6304106812823-Track-time-on-tasks) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Users can correct their own unlocked entries. Editing someone else's time requires Admin authority. Approved timesheet entries remain locked.

## Consequences
Task editing rights alone do not grant time correction rights.

## Acceptance criteria
- **Given** an unlocked entry, **When** its author edits the note, **Then** the correction is saved.
- **Given** another person's unlocked entry, **When** an Admin corrects it, **Then** the change is recorded.
- **Given** another person's entry, **When** a regular task editor changes its duration, **Then** the prior duration remains.
