# PRD-173: Dashboard cards use each viewer's current permissions

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-047](../features/FEAT-047-dashboards-and-reports.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-171](PRD-171-sprint-reports.md), [PRD-172](PRD-172-goal-progress.md)

## Context
A shared Dashboard can span private projects. A creator may have broader rights than a reader.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-047-dashboards-and-reports.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6312198211863-Share-Dashboards) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Share filtered Dashboards with automatic refresh and number, bar, pie, line, table, task list, time, Sprint, Goal and text cards. Evaluate data and totals separately for each viewer at every refresh.

## Consequences
Sharing a Dashboard does not share its source items.

## Acceptance criteria
- **Given** a creator sees ten tasks, **When** a viewer can read six, **Then** the viewer's count is six.
- **Given** one more task becomes private, **When** the Dashboard refreshes, **Then** the count falls to five.
- **Given** a viewer lacks all source access, **When** a chart loads, **Then** no hidden values or labels appear.
