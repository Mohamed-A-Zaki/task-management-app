# PRD-118: Concurrent task changes resolve per field

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-018](../features/FEAT-018-live-activity.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-093](PRD-093-task-dates.md)

## Context
People update tasks together. A date edit should not erase a priority edit.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-018-live-activity.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/20480816374423-Teamwork-best-practices) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Authorized viewers receive live activity and updated task values. The last accepted write wins for each ordinary field independently, subject to its validation rules.

## Consequences
Rejected changes cannot replace accepted values.

## Acceptance criteria
- **Given** two editors, **When** one changes priority and the other changes dates, **Then** both changes appear live.
- **Given** two successive accepted priorities, **When** both edits finish, **Then** the later priority is shown.
- **Given** an invalid date range, **When** an editor submits it, **Then** the prior dates remain.
