# PRD-174: Reports derive activity from visible work

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-047](../features/FEAT-047-dashboards-and-reports.md)
- **Related:** [PRD-101](PRD-101-status-transitions.md), [PRD-165](PRD-165-team-capacity.md)

## Context
Managers need both duration and completion information. A single snapshot cannot show time in a stage.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-047-dashboards-and-reports.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6312198211863-Share-Dashboards) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Report Time in Status from status intervals, Workload from assignments and capacity, member completion from finished work and Pulse from visible activity. Apply selected periods and permission filters to all reports.

## Consequences
The same task can contribute separate intervals to the same status.

## Acceptance criteria
- **Given** a task spends two hours in Active, **When** Time in Status opens, **Then** two hours are attributed to Active.
- **Given** a task returns for another hour, **When** the report totals both intervals, **Then** Active totals three hours.
- **Given** a private event, **When** an unauthorized user opens Pulse, **Then** that event is absent.
